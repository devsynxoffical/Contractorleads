import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { logActivity } from "@/lib/credits";
import { runLeadPipeline } from "@/lib/services/lead-pipeline";
import { resolveSearchCriteria, formatSearchLabel } from "@/lib/search-criteria";
import { sendLeadScrapeEmail } from "@/lib/email";
import { appBaseUrl } from "@/lib/email-brand";
import {
  assertSearchRateLimit,
  getLeadGenerationCapacity,
  leadLimitPayload,
  unlockLeads,
} from "@/lib/lead-access";
import { CREDIT_COSTS } from "@/lib/constants";
import { freeLeadIds } from "@/lib/lead-quality";
import { schedulePostSearchEnrichment } from "@/lib/services/post-search-verify";
import { scheduleAutoEnrichment } from "@/lib/enrichment/auto";

/** Large volume searches can run several minutes. */
export const maxDuration = 300;

/** Remaining lead generation capacity for the signed-in user. */
export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const capacity = await getLeadGenerationCapacity(user.id);
  return NextResponse.json({ capacity });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const rate = await assertSearchRateLimit(user.id);
    if (!rate.ok) {
      return NextResponse.json({ error: rate.error }, { status: 429 });
    }

    const body = await request.json();
    const resolved = resolveSearchCriteria(body);
    if (!resolved.ok) {
      return NextResponse.json({ error: resolved.error }, { status: 400 });
    }

    const capacity = await getLeadGenerationCapacity(user.id);
    if (capacity.available < 1) {
      return NextResponse.json(leadLimitPayload(capacity), { status: 402 });
    }

    const {
      industry,
      country,
      locationScope,
      state,
      city,
      zip,
      customLocation,
      radius,
      targetLeadCount: requestedCount,
      smeTeamSize,
      smeBusinessAge,
      smeMinScore,
      smeRequireDecisionMaker,
      smeExcludeEnterprise,
    } = resolved.criteria;

    const targetLeadCount = Math.min(requestedCount, capacity.available);
    const capped = targetLeadCount < requestedCount;
    const wantsStream =
      body.stream === true ||
      request.headers.get("accept")?.includes("text/event-stream");

    if (wantsStream) {
      const responseStream = new TransformStream();
      const writer = responseStream.writable.getWriter();
      const encoder = new TextEncoder();

      const sendEvent = async (event: string, data: unknown) => {
        try {
          await writer.write(
            encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`),
          );
        } catch {
          /* client disconnected */
        }
      };

      // Immediate handshake byte flush to prevent reverse-proxy buffering
      void writer.write(encoder.encode(": connected\n\n"));

      (async () => {
        try {
          await sendEvent("start", {
            targetLeadCount,
            requestedCount,
            industry,
            location: customLocation || city || state || country,
            smeTeamSize,
            smeBusinessAge,
            smeMinScore,
            smeRequireDecisionMaker,
          });

          const result = await runLeadPipeline({
            userId: user.id,
            industry,
            country,
            locationScope,
            state,
            city,
            zip,
            customLocation,
            radius,
            targetLeadCount,
            smeTeamSize,
            smeBusinessAge,
            smeMinScore,
            smeRequireDecisionMaker,
            smeExcludeEnterprise,
            onLeadDiscovered: async (lead, progress) => {
              await sendEvent("lead", {
                lead: {
                  ...lead,
                  unlocked: true,
                },
                current: progress.current,
                target: progress.target,
                placeName: progress.placeName,
                scanned: progress.scanned,
              });
            },
          });

          let billedCharged = 0;
          let billedCreditsRemaining: number | null = null;
          let unlockedIds = new Set<string>();
          let leadsBilled = 0;
          let leadsFree = 0;
          let skippedForCredits = 0;

          if (result.leads.length > 0) {
            try {
              const billed = await unlockLeads({
                userId: user.id,
                leadIds: result.leads.map((l) => l.id),
                action: "lead_generate",
                allowPartial: true,
                freeLeadIds: freeLeadIds(result.leads),
              });
              billedCharged = billed.charged;
              billedCreditsRemaining = billed.creditsRemaining;
              unlockedIds = new Set(billed.unlockedIds);
              leadsBilled = billed.newlyUnlocked.length;
              leadsFree = billed.freeUnlocked.length;
              skippedForCredits = billed.skippedForCredits;
            } catch (err) {
              console.error("[leads/search stream] billing error:", err);
            }
          }

          const capNote = capped
            ? ` (capped to ${targetLeadCount} by lead limit)`
            : "";
          const billNote =
            billedCharged > 0
              ? ` · ${billedCharged} credits for ${leadsBilled} lead${leadsBilled === 1 ? "" : "s"}`
              : "";

          await logActivity(
            user.id,
            "search",
            `Found ${result.leads.length} leads for ${industry} in ${
              locationScope === "country" ? country : state || city || country
            }${capNote}${billNote}`,
            {
              searchId: result.search.id,
              charged: billedCharged,
              leadsReturned: result.leads.length,
              leadsBilled,
              leadsFree,
              skippedForCredits,
              requestedLeadCount: requestedCount,
            },
          );

          const hotCount = result.leads.filter(
            (l) => l.qualityTier === "hot",
          ).length;
          const warmCount = result.leads.filter(
            (l) => l.qualityTier === "warm",
          ).length;
          void sendLeadScrapeEmail({
            userId: user.id,
            to: user.email,
            name: user.name,
            industry,
            locationLabel: formatSearchLabel({
              industry,
              country,
              locationScope,
              state,
              city,
              customLocation,
            }).replace(`${industry} `, ""),
            leadCount: result.leads.length,
            hotCount,
            warmCount,
            sampleNames: result.leads.slice(0, 5).map((l) => l.businessName),
            searchUrl: `${appBaseUrl()}/leads/search`,
          });

          // Free owner search and mailbox checks run after the response; they never delay it.
          void schedulePostSearchEnrichment(result.leads);
          // Paying workspaces: paid owner, email and mobile lookup on the leads they were billed for.
          void scheduleAutoEnrichment(
            user,
            result.search.id,
            result.leads.filter((l) => unlockedIds.has(l.id)),
          );

          const freshCapacity = await getLeadGenerationCapacity(user.id);
          const redacted = result.leads.map((lead) => ({
            ...lead,
            unlocked: unlockedIds.has(lead.id),
          }));

          await sendEvent("done", {
            search: result.search,
            leads: redacted,
            creditsRemaining: billedCreditsRemaining ?? freshCapacity.balance,
            capacity: freshCapacity,
            meta: {
              ...result.meta,
              requestedLeadCount: requestedCount,
              targetLeadCount,
              leadsReturned: result.leads.length,
              leadsBilled,
              leadsFree,
              skippedForCredits,
              cappedByLeadLimit: capped,
              billing: {
                searchCharged: billedCharged,
                leadsBilled,
                costPerLead: CREDIT_COSTS.lead,
                note: `Charged for ${leadsBilled} lead${leadsBilled === 1 ? "" : "s"} returned (${CREDIT_COSTS.lead} credits each).${leadsFree > 0 ? ` ${leadsFree} with no phone or working email: free.` : ""} Re-export is free.`,
              },
            },
          });
        } catch (err) {
          const message = err instanceof Error ? err.message : "Search failed";
          await sendEvent("error", { error: message });
        } finally {
          try {
            await writer.close();
          } catch {
            /* ignore stream close */
          }
        }
      })();

      return new Response(responseStream.readable, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform, no-store",
          "Connection": "keep-alive",
          "X-Accel-Buffering": "no",
        },
      });
    }

    const result = await runLeadPipeline({
      userId: user.id,
      industry,
      country,
      locationScope,
      state,
      city,
      zip,
      customLocation,
      radius,
      targetLeadCount,
      smeTeamSize,
      smeBusinessAge,
      smeMinScore,
      smeRequireDecisionMaker,
      smeExcludeEnterprise,
    });

    // Bill only for leads actually returned (e.g. request 50 → get 48 → charge 48).
    // allowPartial covers rare concurrent races without double-billing.
    let billedCharged = 0;
    let billedCreditsRemaining: number | null = null;
    let unlockedIds = new Set<string>();
    let leadsBilled = 0;
    let leadsFree = 0;
    let skippedForCredits = 0;
    if (result.leads.length > 0) {
      try {
        const billed = await unlockLeads({
          userId: user.id,
          leadIds: result.leads.map((l) => l.id),
          action: "lead_generate",
          allowPartial: true,
          freeLeadIds: freeLeadIds(result.leads),
        });
        billedCharged = billed.charged;
        billedCreditsRemaining = billed.creditsRemaining;
        unlockedIds = new Set(billed.unlockedIds);
        leadsBilled = billed.newlyUnlocked.length;
        leadsFree = billed.freeUnlocked.length;
        skippedForCredits = billed.skippedForCredits;

        // Zero affordable slots (balance race) — unlockLeads throws; if it
        // returned empty newlyUnlocked with no prior unlocks, treat as fail.
        if (
          billed.newlyUnlocked.length === 0 &&
          billed.unlockedIds.length === 0
        ) {
          return NextResponse.json(
            {
              error:
                "Not enough credits to bill the leads that were found. Purchase more on Billing, then export them.",
              code: "INSUFFICIENT_CREDITS",
              search: result.search,
              leadsFound: result.leads.length,
              upgradeUrl: "/billing",
            },
            { status: 402 },
          );
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "";
        if (msg === "INSUFFICIENT_CREDITS") {
          return NextResponse.json(
            {
              error:
                "Not enough credits to bill the leads that were found. Purchase more on Billing, then export them.",
              code: "INSUFFICIENT_CREDITS",
              search: result.search,
              leadsFound: result.leads.length,
              upgradeUrl: "/billing",
            },
            { status: 402 },
          );
        }
        throw err;
      }
    }

    const capNote = capped
      ? ` (capped to ${targetLeadCount} by lead limit)`
      : "";
    const billNote =
      billedCharged > 0
        ? ` · ${billedCharged} credits for ${leadsBilled} lead${leadsBilled === 1 ? "" : "s"}`
        : "";

    await logActivity(
      user.id,
      "search",
      `Found ${result.leads.length} leads for ${industry} in ${
        locationScope === "country" ? country : state || city || country
      }${capNote}${billNote}`,
      {
        searchId: result.search.id,
        charged: billedCharged,
        leadsReturned: result.leads.length,
        leadsBilled,
        leadsFree,
        skippedForCredits,
        requestedLeadCount: requestedCount,
      },
    );

    const hotCount = result.leads.filter((l) => l.qualityTier === "hot").length;
    const warmCount = result.leads.filter(
      (l) => l.qualityTier === "warm",
    ).length;
    void sendLeadScrapeEmail({
      userId: user.id,
      to: user.email,
      name: user.name,
      industry,
      locationLabel: formatSearchLabel({
        industry,
        country,
        locationScope,
        state,
        city,
        customLocation,
      }).replace(`${industry} `, ""),
      leadCount: result.leads.length,
      hotCount,
      warmCount,
      sampleNames: result.leads.slice(0, 5).map((l) => l.businessName),
      searchUrl: `${appBaseUrl()}/leads/search`,
    });

    // Free owner search and mailbox checks run after the response; they never delay it.
    void schedulePostSearchEnrichment(result.leads);
    // Paying workspaces: paid owner, email and mobile lookup on the leads they were billed for.
    void scheduleAutoEnrichment(
      user,
      result.search.id,
      result.leads.filter((l) => unlockedIds.has(l.id)),
    );

    const freshCapacity = await getLeadGenerationCapacity(user.id);

    const redacted = result.leads.map((lead) => ({
      ...lead,
      unlocked: unlockedIds.has(lead.id),
    }));

    return NextResponse.json({
      search: result.search,
      leads: redacted,
      creditsRemaining: billedCreditsRemaining ?? freshCapacity.balance,
      capacity: freshCapacity,
      meta: {
        ...result.meta,
        requestedLeadCount: requestedCount,
        targetLeadCount,
        leadsReturned: result.leads.length,
        leadsBilled,
        leadsFree,
        skippedForCredits,
        cappedByLeadLimit: capped,
        billing: {
          searchCharged: billedCharged,
          leadsBilled,
          costPerLead: CREDIT_COSTS.lead,
          note: `Charged for ${leadsBilled} lead${leadsBilled === 1 ? "" : "s"} returned (${CREDIT_COSTS.lead} credits each).${leadsFree > 0 ? ` ${leadsFree} with no phone or working email: free.` : ""} Re-export is free.`,
        },
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Search failed";
    const isPlaces =
      err instanceof Error &&
      (err.name === "GooglePlacesError" ||
        message.includes("Location search is temporarily unavailable"));
    if (isPlaces) {
      return NextResponse.json({ error: message }, { status: 503 });
    }
    console.error("[leads/search]", err);
    return NextResponse.json({ error: "Search failed. Please try again." }, {
      status: 500,
    });
  }
}
