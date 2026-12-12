"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  HiOutlineArrowPath,
  HiOutlineBolt,
  HiOutlineBookmark,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheck,
  HiOutlineCheckBadge,
  HiOutlineCpuChip,
  HiOutlineFire,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineXMark,
} from "react-icons/hi2";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ANY_COUNTRY_CODE,
  AUDIENCE_PRESETS,
  getTierOneCountry,
  getRegionAnyLabel,
  getRegionsForCountry,
  INDUSTRIES,
  TIER_ONE_COUNTRIES,
} from "@/lib/constants";
import {
  CUSTOM_INDUSTRY_VALUE,
  isPresetIndustry,
  resolveSearchCriteria,
} from "@/lib/search-criteria";
import {
  PageHeader,
  SecondaryActionLink,
  LOGO_GRADIENT,
} from "@/components/layout/page-header";
import {
  startNavigationProgress,
  stopNavigationProgress,
} from "@/components/layout/navigation-progress";
import { notifyCreditsChanged } from "@/lib/client/credits-sync";
import {
  PromptCard,
  SectionHeading,
  SectionLabel,
  StatChip,
} from "@/components/ui/section";
import {
  LeadResultsHeader,
  LeadResultsList,
} from "@/components/leads/lead-result-card";
import { ExportLeadsButtons } from "@/components/leads/export-leads-buttons";
import { LocationAutocomplete } from "@/components/leads/location-autocomplete";
import {
  loadFinderSearchCache,
  saveFinderSearchCache,
  type SearchSessionLead,
} from "@/lib/client/search-session";

type Lead = SearchSessionLead & {
  phone: string | null;
  industry: string | null;
  verificationStatus?: "verified" | "invalid" | string | null;
  emailStatus?: string | null;
  emailBounceRisk?: string | null;
  isRoleAccount?: boolean | null;
  emailVerifySource?: string | null;
  emailScore?: number | null;
  emailSubStatus?: string | null;
  emailVerifiedAt?: string | null;
};

function hasLinkedInAndSocial(lead: Lead): boolean {
  const linkedin = Boolean(
    lead.linkedinUrl || lead.linkedinCompanyUrl || lead.linkedinOwnerUrl,
  );
  const social = Boolean(
    lead.facebook || lead.instagram || lead.youtube || lead.tiktok,
  );
  return linkedin && social;
}

/** LinkedIn + social leads first, then the rest — each group by score. */
function byLeadScoreDesc(leads: Lead[]): Lead[] {
  return [...leads].sort((a, b) => {
    const aRank = hasLinkedInAndSocial(a) ? 0 : 1;
    const bRank = hasLinkedInAndSocial(b) ? 0 : 1;
    if (aRank !== bRank) return aRank - bRank;
    return b.leadScore - a.leadScore;
  });
}

const SEARCH_STAGES = [
  { pct: 12, label: "Searching Google Places…" },
  { pct: 38, label: "Enriching contacts & social profiles…" },
  { pct: 62, label: "AI scoring & verification…" },
  { pct: 88, label: "Finalizing your lead list…" },
] as const;

const QUICK_SEARCHES = [
  {
    title: "Roofing · Texas",
    description: "High-intent roofers in TX metros",
    industry: "Roofing",
    state: "TX",
    city: "Austin",
    radius: "25",
  },
  {
    title: "HVAC · Florida",
    description: "AC & heating contractors statewide",
    industry: "HVAC",
    state: "FL",
    city: "Miami",
    radius: "25",
  },
  {
    title: "Plumbing · California",
    description: "Licensed plumbers near major cities",
    industry: "Plumbing",
    state: "CA",
    city: "Los Angeles",
    radius: "25",
  },
  {
    title: "Solar · Arizona",
    description: "Installers in the Southwest corridor",
    industry: "Solar",
    state: "AZ",
    city: "Phoenix",
    radius: "50",
  },
];

export function LeadSearchForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [formKey, setFormKey] = useState(0);
  const [preset, setPreset] = useState<{
    industry: string;
    customIndustry?: string;
    industryMode: "preset" | "custom";
    country: string;
    locationScope: "local" | "country";
    locationMode: "standard" | "custom";
    customLocation?: string;
    state?: string;
    city: string;
    radius?: string;
  } | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [industryMode, setIndustryMode] = useState<"preset" | "custom">("preset");
  const [selectedCountry, setSelectedCountry] = useState("US");
  const [locationScope, setLocationScope] =
    useState<"local" | "country">("local");
  const [locationMode, setLocationMode] = useState<"standard" | "custom">("standard");
  const [customIndustry, setCustomIndustry] = useState("");
  const [customLocation, setCustomLocation] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [city, setCity] = useState("");
  const [targetLeadCount, setTargetLeadCount] = useState(50);
  const [smeTeamSize, setSmeTeamSize] = useState<string>("1-15");
  const [smeBusinessAge, setSmeBusinessAge] = useState<string>("all");
  const [smeMinScore, setSmeMinScore] = useState<number>(0);
  const [smeRequireDecisionMaker, setSmeRequireDecisionMaker] = useState<boolean>(true);
  const [smeExcludeEnterprise, setSmeExcludeEnterprise] = useState<boolean>(true);
  const [leadCapacity, setLeadCapacity] = useState<number | null>(null);
  const [filterNote, setFilterNote] = useState<string | null>(null);
  const [stage, setStage] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [liveStatus, setLiveStatus] = useState<{
    current: number;
    target: number;
    placeName: string;
  } | null>(null);
  const [restoring, setRestoring] = useState(true);
  const [showSaveSegmentModal, setShowSaveSegmentModal] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [segmentIndustry, setSegmentIndustry] = useState("");
  const [segmentCountry, setSegmentCountry] = useState("US");
  const [segmentState, setSegmentState] = useState("");
  const [segmentCity, setSegmentCity] = useState("");
  const [segmentWhen, setSegmentWhen] = useState("today");
  const [savingSegment, setSavingSegment] = useState(false);
  const [savedSegmentId, setSavedSegmentId] = useState<string | null>(null);
  const [segmentSuccessMsg, setSegmentSuccessMsg] = useState<string | null>(null);
  const [segmentError, setSegmentError] = useState<string | null>(null);
  const [verifyingEmails, setVerifyingEmails] = useState(false);
  const [emailStatusFilter, setEmailStatusFilter] = useState<
    "all" | "safe" | "catchall" | "role" | "invalid" | "unknown"
  >("all");
  const [verifyResultMsg, setVerifyResultMsg] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  async function handleTripleCheckEmails() {
    if (leads.length === 0 || verifyingEmails) return;
    setVerifyingEmails(true);
    setVerifyResultMsg(null);
    try {
      const res = await fetch("/api/leads/bulk-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadIds: leads.map((l) => l.id),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setVerifyResultMsg({
          type: "error",
          text: data.error || "Email verification failed. Please try again.",
        });
        return;
      }

      const byLeadId = new Map<
        string,
        {
          emailStatus: string;
          emailBounceRisk: string | null;
          isRoleAccount: boolean;
          emailVerifySource: string | null;
          emailScore: number | null;
          emailSubStatus: string | null;
          emailVerifiedAt: string | null;
        }
      >();
      if (Array.isArray(data.results)) {
        for (const r of data.results) {
          byLeadId.set(r.leadId, r);
        }
      }

      // Preserve all leads so phone numbers remain accessible for calls & SMS!
      const nextLeads = leads.map((l) => {
        const v = byLeadId.get(l.id);
        if (!v) return l;
        return {
          ...l,
          verificationStatus:
            v.emailStatus === "invalid"
              ? ("invalid" as const)
              : v.emailStatus === "safe"
                ? ("verified" as const)
                : ("risky" as const),
          emailStatus: v.emailStatus,
          emailBounceRisk: v.emailBounceRisk,
          isRoleAccount: v.isRoleAccount,
          emailVerifySource: v.emailVerifySource,
          emailScore: v.emailScore,
          emailSubStatus: v.emailSubStatus,
          emailVerifiedAt: v.emailVerifiedAt,
        };
      });
      setLeads(nextLeads);

      saveFinderSearchCache({
        leads: nextLeads,
        industry: selectedIndustry || "",
        country: selectedCountry || "US",
        locationScope,
        state: selectedState,
        city,
        customLocation,
        zip: "",
        selectedLeadIds: nextLeads.map((l) => l.id),
      });

      const safeCount = data.safeCount ?? 0;
      const catchallCount = data.catchallCount ?? 0;
      const roleCount = data.roleCount ?? 0;
      const invalidCount = data.invalidCount ?? 0;

      setVerifyResultMsg({
        type: "success",
        text: `Verification complete: 🟢 ${safeCount} Safe · 🟡 ${catchallCount} Catchall · 🟠 ${roleCount} Role Acct · 🔴 ${invalidCount} Invalid (phone numbers preserved for calling/SMS).`,
      });
    } catch {
      setVerifyResultMsg({
        type: "error",
        text: "Network error while verifying emails. Please try again.",
      });
    } finally {
      setVerifyingEmails(false);
    }
  }

  useEffect(() => {
    if (!loading) {
      setProgressPct(0);
      return;
    }
    const stageIdx = Math.min(Math.max(stage, 1), SEARCH_STAGES.length) - 1;
    const target = SEARCH_STAGES[stageIdx]?.pct ?? 12;
    setProgressPct((p) => Math.max(p, target));

    const id = window.setInterval(() => {
      setProgressPct((p) => {
        const cap = stage >= 4 ? 96 : Math.min(target + 10, 94);
        if (p >= cap) return p;
        return Math.min(cap, p + 1);
      });
    }, 450);
    return () => window.clearInterval(id);
  }, [loading, stage]);

  useEffect(() => {
    let cancelled = false;
    async function loadCapacity() {
      try {
        const res = await fetch("/api/leads/search");
        const data = await res.json();
        if (!cancelled && res.ok && typeof data.capacity?.available === "number") {
          setLeadCapacity(data.capacity.available);
          setTargetLeadCount((n) =>
            data.capacity.available > 0
              ? Math.min(n, data.capacity.available)
              : n,
          );
        }
      } catch {
        /* ignore */
      }
    }
    void loadCapacity();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const qIndustry = searchParams.get("industry");
    const qState = searchParams.get("state")?.trim().toUpperCase() ?? "";
    if (qIndustry && isPresetIndustry(qIndustry)) {
      setSelectedIndustry(qIndustry);
      setIndustryMode("preset");
      setPreset((p) => ({
        industry: qIndustry,
        customIndustry: "",
        industryMode: "preset",
        country: p?.country ?? "US",
        locationScope: qState ? "local" : (p?.locationScope ?? "local"),
        locationMode: p?.locationMode ?? "standard",
        customLocation: p?.customLocation ?? "",
        state: qState || p?.state,
        city: p?.city ?? "",
        radius: p?.radius ?? "25",
      }));
      if (qState) {
        setSelectedState(qState);
        setLocationScope("local");
        setSelectedCountry("US");
      }
    }
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    const deepLinkIndustry = searchParams.get("industry");
    // Deep-link from Industries should start a fresh search form, not restore cache
    const skipRestore = Boolean(deepLinkIndustry && isPresetIndustry(deepLinkIndustry));

    async function restoreSession() {
      if (skipRestore) {
        if (!cancelled) setRestoring(false);
        return;
      }

      const cached = loadFinderSearchCache();
      if (cached?.leads.length) {
        if (cancelled) return;
        setLeads(byLeadScoreDesc(cached.leads as Lead[]));
        setSelected(new Set(cached.selectedLeadIds));
        setPreset({
          industry: cached.industry,
          customIndustry: isPresetIndustry(cached.industry) ? "" : cached.industry,
          industryMode: isPresetIndustry(cached.industry) ? "preset" : "custom",
          country: cached.country ?? "US",
          locationScope: cached.locationScope ?? "local",
          locationMode: cached.customLocation ? "custom" : "standard",
          customLocation: cached.customLocation ?? "",
          state: cached.state,
          city: cached.city,
          radius: cached.radius,
        });
        setIndustryMode(isPresetIndustry(cached.industry) ? "preset" : "custom");
        setSelectedCountry(cached.country ?? "US");
        setLocationScope(cached.locationScope ?? "local");
        setSelectedIndustry(
          isPresetIndustry(cached.industry) ? cached.industry : ""
        );
        setLocationMode(cached.customLocation ? "custom" : "standard");
        setCustomIndustry(isPresetIndustry(cached.industry) ? "" : cached.industry);
        setCustomLocation(cached.customLocation ?? "");
        setSelectedState(cached.state ?? "");
        setCity(cached.city ?? "");
        setFormKey((k) => k + 1);
        setStage(4);
        setRestoring(false);
        return;
      }

      try {
        const res = await fetch("/api/leads/search/latest");
        if (!res.ok || cancelled) return;
        const data = await res.json();
        const found = byLeadScoreDesc((data.leads ?? []) as Lead[]);
        if (!found.length || cancelled) return;

        const s = data.search;
        const industry = s.industry ?? "";
        const customLoc =
          s.locationScope !== "country" &&
          s.city &&
          !s.state &&
          !s.zip
            ? s.city
            : "";
        setLeads(found);
        setSelected(new Set(found.map((l) => l.id)));
        setPreset({
          industry: isPresetIndustry(industry) ? industry : CUSTOM_INDUSTRY_VALUE,
          customIndustry: isPresetIndustry(industry) ? "" : industry,
          industryMode: isPresetIndustry(industry) ? "preset" : "custom",
          country: s.country ?? "US",
          locationScope: s.locationScope ?? "local",
          locationMode: customLoc ? "custom" : "standard",
          customLocation: customLoc,
          state: s.state ?? "",
          city: customLoc ? "" : (s.city ?? ""),
          radius: String(s.radius ?? 25),
        });
        setIndustryMode(isPresetIndustry(industry) ? "preset" : "custom");
        setSelectedCountry(s.country ?? "US");
        setLocationScope(s.locationScope ?? "local");
        setSelectedIndustry(isPresetIndustry(industry) ? industry : "");
        setLocationMode(customLoc ? "custom" : "standard");
        setCustomIndustry(isPresetIndustry(industry) ? "" : industry);
        setCustomLocation(customLoc);
        setSelectedState(s.state ?? "");
        setCity(customLoc ? "" : (s.city ?? ""));
        setFormKey((k) => k + 1);
        setStage(4);
        saveFinderSearchCache({
          searchId: s.id,
          leads: found,
          industry,
          country: s.country ?? "US",
          locationScope: s.locationScope ?? "local",
          state: s.state ?? undefined,
          city: customLoc ? "" : (s.city ?? ""),
          customLocation: customLoc,
          zip: s.zip ?? "",
          radius: s.radius ? String(s.radius) : undefined,
          selectedLeadIds: found.map((l) => l.id),
        });
      } finally {
        if (!cancelled) setRestoring(false);
      }
    }

    void restoreSession();
    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  async function runSearch(payload: {
    industry: string;
    customIndustry?: string;
    country?: string;
    locationScope?: "local" | "country";
    state?: string;
    city?: string;
    zip?: string;
    customLocation?: string;
    radius?: string | number;
    targetLeadCount?: number;
    smeTeamSize?: string;
    smeBusinessAge?: string;
    smeMinScore?: number;
    smeRequireDecisionMaker?: boolean;
    smeExcludeEnterprise?: boolean;
  }) {
    const resolved = resolveSearchCriteria(payload);
    if (!resolved.ok) {
      setError(resolved.error);
      return;
    }

    const criteria = resolved.criteria;
    setLoading(true);
    startNavigationProgress();
    setError("");
    setFilterNote(null);
    setLeads([]);
    setStage(1);
    setProgressPct(8);

    const timers = [
      setTimeout(() => setStage(2), 1800),
      setTimeout(() => setStage(3), 4500),
      setTimeout(() => setStage(4), 9000),
    ];

    try {
      const res = await fetch("/api/leads/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream, application/json",
        },
        body: JSON.stringify({ ...criteria, stream: true }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Search failed");
        if (typeof data.available === "number") {
          setLeadCapacity(data.available);
        }
        setLoading(false);
        setStage(0);
        setProgressPct(0);
        setLiveStatus(null);
        return;
      }

      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("text/event-stream") && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const parts = buffer.split("\n\n");
          buffer = parts.pop() || "";

          for (const part of parts) {
            if (!part.trim()) continue;
            const eventMatch = part.match(/^event:\s*(\w+)/m);
            const dataMatch = part.match(/^data:\s*(.+)$/m);
            if (!dataMatch) continue;

            const eventType = eventMatch ? eventMatch[1] : "message";
            let payload: any;
            try {
              payload = JSON.parse(dataMatch[1]);
            } catch {
              continue;
            }

            if (eventType === "start") {
              setStage(2);
            } else if (eventType === "lead") {
              const newLead = payload.lead as Lead;
              setStage(3);
              setLiveStatus({
                current: payload.current,
                target: payload.target,
                placeName: payload.placeName,
              });
              setLeads((prev) => {
                const existingIdx = prev.findIndex((l) => l.id === newLead.id);
                if (existingIdx >= 0) {
                  const copy = [...prev];
                  copy[existingIdx] = newLead;
                  return copy;
                }
                return [newLead, ...prev];
              });
              setSelected((prev) => new Set([...prev, newLead.id]));
              if (payload.target > 0) {
                const pct = Math.min(
                  96,
                  Math.round((payload.current / payload.target) * 90) + 10,
                );
                setProgressPct(pct);
              }
            } else if (eventType === "done") {
              setProgressPct(100);
              setLiveStatus(null);
              const ranked = byLeadScoreDesc(payload.leads as Lead[]);
              setLeads(ranked);
              setSelected(new Set(ranked.map((l) => l.id)));
              if (typeof payload.capacity?.available === "number") {
                setLeadCapacity(payload.capacity.available);
              }
              if (typeof payload.creditsRemaining === "number") {
                notifyCreditsChanged(payload.creditsRemaining);
              } else if (typeof payload.capacity?.balance === "number") {
                notifyCreditsChanged(payload.capacity.balance);
              }
              setStage(4);
              const billed = payload.meta?.billing?.searchCharged;
              const returned = payload.meta?.leadsReturned ?? ranked.length;
              const billedCount = payload.meta?.leadsBilled ?? returned;
              const requested = payload.meta?.requestedLeadCount;
              if (typeof billed === "number" && billed > 0) {
                const shortfall =
                  typeof requested === "number" && requested > billedCount
                    ? ` Requested ${requested}, billed ${billedCount}.`
                    : "";
                setFilterNote(
                  `Charged ${billed} credits for ${billedCount} lead${billedCount === 1 ? "" : "s"} (${payload.meta.billing.costPerLead} each).${shortfall}`,
                );
              } else if (payload.meta?.cappedByLeadLimit) {
                setFilterNote(
                  `Requested ${payload.meta.requestedLeadCount} leads — capped to ${payload.meta.targetLeadCount} by your remaining lead limit. Export existing leads or buy credits to raise the cap.`,
                );
              }
              saveFinderSearchCache({
                searchId: payload.search?.id,
                leads: ranked,
                industry: criteria.industry,
                country: criteria.country,
                locationScope: criteria.locationScope,
                state: criteria.state,
                city: criteria.city ?? "",
                customLocation: criteria.customLocation ?? "",
                zip: criteria.zip ?? "",
                radius: criteria.radius ? String(criteria.radius) : undefined,
                selectedLeadIds: ranked.map((l) => l.id),
              });
            } else if (eventType === "error") {
              setError(payload.error || "Search failed");
            }
          }
        }
      } else {
        const data = await res.json();
        setProgressPct(100);
        const ranked = byLeadScoreDesc(data.leads as Lead[]);
        setLeads(ranked);
        setSelected(new Set(ranked.map((l) => l.id)));
        if (typeof data.capacity?.available === "number") {
          setLeadCapacity(data.capacity.available);
        }
        if (typeof data.creditsRemaining === "number") {
          notifyCreditsChanged(data.creditsRemaining);
        } else if (typeof data.capacity?.balance === "number") {
          notifyCreditsChanged(data.capacity.balance);
        }
        setStage(4);
        const billed = data.meta?.billing?.searchCharged;
        const returned = data.meta?.leadsReturned ?? ranked.length;
        const billedCount = data.meta?.leadsBilled ?? returned;
        const requested = data.meta?.requestedLeadCount;
        if (typeof billed === "number" && billed > 0) {
          const shortfall =
            typeof requested === "number" && requested > billedCount
              ? ` Requested ${requested}, billed ${billedCount}.`
              : "";
          setFilterNote(
            `Charged ${billed} credits for ${billedCount} lead${billedCount === 1 ? "" : "s"} (${data.meta.billing.costPerLead} each).${shortfall}`,
          );
        } else if (data.meta?.cappedByLeadLimit) {
          setFilterNote(
            `Requested ${data.meta.requestedLeadCount} leads — capped to ${data.meta.targetLeadCount} by your remaining lead limit. Export existing leads or buy credits to raise the cap.`,
          );
        }
        saveFinderSearchCache({
          searchId: data.search?.id,
          leads: ranked,
          industry: criteria.industry,
          country: criteria.country,
          locationScope: criteria.locationScope,
          state: criteria.state,
          city: criteria.city ?? "",
          customLocation: criteria.customLocation ?? "",
          zip: criteria.zip ?? "",
          radius: criteria.radius ? String(criteria.radius) : undefined,
          selectedLeadIds: ranked.map((l) => l.id),
        });
      }
    } finally {
      timers.forEach(clearTimeout);
      setLoading(false);
      setLiveStatus(null);
      setStage(0);
      stopNavigationProgress();
    }
  }

  async function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const scope: "local" | "country" =
      selectedCountry === ANY_COUNTRY_CODE ? "country" : locationScope;
    await runSearch({
      industry:
        industryMode === "custom" ? CUSTOM_INDUSTRY_VALUE : selectedIndustry,
      customIndustry: customIndustry,
      country: selectedCountry,
      locationScope: scope,
      state:
        scope === "local" && locationMode === "standard"
          ? String(form.get("state") || "")
          : undefined,
      city:
        scope === "local" && locationMode === "standard"
          ? String(form.get("city") || "")
          : undefined,
      zip:
        scope === "local" && locationMode === "standard"
          ? String(form.get("zip") || "")
          : undefined,
      customLocation:
        scope === "local" && locationMode === "custom"
          ? customLocation
          : undefined,
      radius:
        scope === "local"
          ? String(form.get("radius") || "25")
          : undefined,
      targetLeadCount,
      smeTeamSize,
      smeBusinessAge,
      smeMinScore,
      smeRequireDecisionMaker,
      smeExcludeEnterprise,
    });
  }

  function applyQuick(q: (typeof QUICK_SEARCHES)[number]) {
    setIndustryMode("preset");
    setSelectedCountry("US");
    setLocationScope("local");
    setLocationMode("standard");
    setCustomIndustry("");
    setCustomLocation("");
    setSelectedIndustry(q.industry);
    setSelectedState(q.state ?? "");
    setCity(q.city ?? "");
    setPreset({
      industry: q.industry,
      industryMode: "preset",
      country: "US",
      locationScope: "local",
      locationMode: "standard",
      state: q.state,
      city: q.city,
      radius: q.radius,
    });
    setFormKey((k) => k + 1);
  }

  const isAnyCountry = selectedCountry === ANY_COUNTRY_CODE;
  // "Any country" is always a country-wide sweep (region/city don't apply).
  const effectiveScope: "local" | "country" = isAnyCountry
    ? "country"
    : locationScope;

  const hotCount = leads.filter((l) => l.qualityTier === "hot").length;
  const avgScore =
    leads.length > 0
      ? Math.round(leads.reduce((s, l) => s + l.leadScore, 0) / leads.length)
      : 0;

  return (
    <div className="page-pad page-enter">
      <div className="mesh-bg -mx-4 -mt-4 mb-6 rounded-b-2xl px-4 pb-6 pt-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 lg:pt-6">
        <PageHeader
          title="Lead Finder"
          description="AI-verified home-service businesses across Tier 1 countries — choose a country, entire-country or local area, then score for outreach fit."
          backHref="/dashboard"
          backLabel="Back to dashboard"
          crumbs={[
            { label: "Home", href: "/home" },
            { label: "Dashboard", href: "/dashboard" },
            { label: "Lead Finder" },
          ]}
          actions={
            <>
              <SecondaryActionLink href="/ask-expert">
                <HiOutlineChatBubbleLeftRight className="h-4 w-4" />
                Ask AI
              </SecondaryActionLink>
              <SecondaryActionLink href="/leads/hot">
                <HiOutlineFire className="h-4 w-4" />
                Hot Leads
              </SecondaryActionLink>
            </>
          }
        />

        <div className="stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatChip label="Coverage" value="Tier 1" hint="US · CA · UK · AU · NZ" />
          <StatChip
            label="Industries"
            value={String(INDUSTRIES.length)}
            hint="Trades + audience presets"
          />
          <StatChip label="Per lead" value="1 credit" hint="Only leads returned" />
          <StatChip label="Re-export" value="Free" hint="Already billed leads" />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="animate-slide-left border-border shadow-[var(--shadow-card)]">
          <div
            className="h-1.5 w-full"
            style={{ background: LOGO_GRADIENT }}
          />
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div>
              <SectionLabel>Search studio</SectionLabel>
              <CardTitle className="mt-1 text-base">Search criteria</CardTitle>
              <p className="mt-1 text-[13px] text-ink-muted">
                Pick a preset or enter a custom service and location.
              </p>
            </div>
            <span className="hidden rounded-lg bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-600 sm:inline">
              Live · AI scored
            </span>
          </CardHeader>
          <CardContent>
            <form
              key={formKey}
              onSubmit={handleSearch}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              <div className="space-y-2 sm:col-span-2 lg:col-span-3">
                <Label>Service / industry</Label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Select
                    value={
                      industryMode === "custom"
                        ? CUSTOM_INDUSTRY_VALUE
                        : selectedIndustry
                    }
                    onChange={(e) => {
                      if (e.target.value === CUSTOM_INDUSTRY_VALUE) {
                        setIndustryMode("custom");
                        return;
                      }
                      setIndustryMode("preset");
                      setSelectedIndustry(e.target.value);
                    }}
                    required={industryMode === "preset"}
                  >
                    <option value="" disabled>
                      Select industry
                    </option>
                    <optgroup label="Trades">
                      {INDUSTRIES.map((i) => (
                        <option key={i} value={i}>
                          {i}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Audiences">
                      {AUDIENCE_PRESETS.map((a) => (
                        <option key={a.id} value={a.label}>
                          {a.label}
                        </option>
                      ))}
                    </optgroup>
                    <option value={CUSTOM_INDUSTRY_VALUE}>Custom service…</option>
                  </Select>
                  {industryMode === "custom" && (
                    <Input
                      value={customIndustry}
                      onChange={(e) => setCustomIndustry(e.target.value)}
                      placeholder="e.g. Window tinting, Dog grooming"
                      required
                    />
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Country</Label>
                <Select
                  value={selectedCountry}
                  onChange={(e) => {
                    setSelectedCountry(e.target.value);
                    if (e.target.value === ANY_COUNTRY_CODE) {
                      setLocationScope("country");
                    }
                    setCustomLocation("");
                    setSelectedState("");
                    setCity("");
                    setFormKey((k) => k + 1);
                  }}
                >
                  <option value={ANY_COUNTRY_CODE}>
                    Any country (US, CA, UK, AU, NZ)
                  </option>
                  {TIER_ONE_COUNTRIES.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Search scope</Label>
                <Select
                  value={isAnyCountry ? "country" : locationScope}
                  disabled={isAnyCountry}
                  onChange={(e) =>
                    setLocationScope(e.target.value as "local" | "country")
                  }
                >
                  <option value="local">Specific area</option>
                  <option value="country">Entire country</option>
                </Select>
              </div>
              {effectiveScope === "local" && (
              <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                <Label>Area type</Label>
                <Select
                  value={locationMode}
                  onChange={(e) =>
                    setLocationMode(e.target.value as "standard" | "custom")
                  }
                >
                  <option value="standard">Region + city / postal code</option>
                  <option value="custom">Custom area…</option>
                </Select>
              </div>
              )}
              {isAnyCountry ? (
                <div className="rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3 text-sm text-ink-muted sm:col-span-2 lg:col-span-3">
                  Searching top matching businesses across{" "}
                  <strong className="text-ink">
                    the United States, Canada, the United Kingdom, Australia and
                    New Zealand
                  </strong>
                  . Region, city, postal code, and radius are not required; the
                  lead budget is shared across all five countries.
                </div>
              ) : locationScope === "country" ? (
                <div className="rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3 text-sm text-ink-muted sm:col-span-2 lg:col-span-3">
                  Searching top matching businesses across{" "}
                  <strong className="text-ink">
                    {getTierOneCountry(selectedCountry).name}
                  </strong>
                  . Region, city, postal code, and radius are not required.
                </div>
              ) : locationMode === "standard" ? (
                <>
                  <div className="space-y-2">
                    <Label>
                      {getTierOneCountry(selectedCountry).regionLabel}
                    </Label>
                    {getRegionsForCountry(selectedCountry).length > 0 ? (
                      <Select
                        name="state"
                        value={selectedState}
                        onChange={(e) => {
                          setSelectedState(e.target.value);
                          setCity("");
                        }}
                      >
                        <option value="">{getRegionAnyLabel(selectedCountry)}</option>
                        {getRegionsForCountry(selectedCountry).map((s) => (
                          <option key={s.code} value={s.code}>
                            {s.name}
                          </option>
                        ))}
                      </Select>
                    ) : (
                      <Input
                        name="state"
                        placeholder={getTierOneCountry(selectedCountry).regionLabel}
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                      />
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input
                      name="city"
                      placeholder={
                        selectedCountry === "CA"
                          ? "Winnipeg"
                          : selectedCountry === "GB"
                            ? "Manchester"
                            : selectedCountry === "AU"
                              ? "Melbourne"
                              : selectedCountry === "NZ"
                                ? "Auckland"
                                : "Austin"
                      }
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{getTierOneCountry(selectedCountry).postalLabel}</Label>
                    <Input
                      name="zip"
                      placeholder={selectedCountry === "US" ? "78701" : "Optional"}
                    />
                  </div>
                </>
              ) : (
                <div className="space-y-2 sm:col-span-2 lg:col-span-3">
                  <Label>Custom area</Label>
                  <LocationAutocomplete
                    value={customLocation}
                    onChange={(v) => setCustomLocation(v)}
                    country={selectedCountry}
                    placeholder={`City, address, or region in ${getTierOneCountry(selectedCountry).name}`}
                  />
                  <p className="text-[12px] text-ink-muted">
                    Type to see matching places below — pick one for the best results.
                  </p>
                </div>
              )}
              {effectiveScope === "local" && (
              <div className="space-y-2">
                <Label>
                  Radius ({getTierOneCountry(selectedCountry).distanceUnit})
                </Label>
                <Select name="radius" defaultValue={preset?.radius ?? "25"}>
                  {[0, 10, 15, 25, 50, 75, 100].map((r) => (
                    <option key={r} value={r}>
                      {r === 0
                        ? `0 ${getTierOneCountry(selectedCountry).distanceUnit} (exact area)`
                        : `${r} ${getTierOneCountry(selectedCountry).distanceUnit}`}
                    </option>
                  ))}
                </Select>
              </div>
              )}

              {/* SME Decision-Maker & Company Sizing Engine */}
              <div className="rounded-xl border border-brand-200/80 bg-gradient-to-br from-brand-50/50 via-[var(--surface)] to-brand-50/20 p-4 space-y-3 sm:col-span-2 lg:col-span-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-600 text-white shadow-xs">
                      <HiOutlineShieldCheck className="h-4 w-4" />
                    </span>
                    <span className="text-[13px] font-bold text-ink">
                      SME Decision-Maker & Sizing Engine
                    </span>
                  </div>
                  <span className="rounded bg-brand-100 px-2.5 py-0.5 text-[10px] font-bold text-brand-800">
                    Live Scraper Filtering Active
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  <div className="min-w-0 space-y-1.5">
                    <Label className="text-[12px] font-semibold text-ink">Target Team Size</Label>
                    <Select
                      value={smeTeamSize}
                      onChange={(e) => setSmeTeamSize(e.target.value)}
                    >
                      <option value="1-15">🎯 1–15 Employees (Prime SME Target)</option>
                      <option value="11-15">⭐ 11–15 Employees (Growing Mid-Contractor)</option>
                      <option value="6-10">6–10 Employees</option>
                      <option value="2-5">2–5 Employees (Small Contractor)</option>
                      <option value="solo">Solo / 1 Person</option>
                      <option value="16-20">16–20 Employees</option>
                      <option value="21+">21+ Employees (Large)</option>
                      <option value="all">Any Team Size</option>
                    </Select>
                    <p className="text-[11px] text-ink-muted">
                      Filters candidates live during crawl to deliver exact team size.
                    </p>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label className="text-[12px] font-semibold text-ink">Business Age Range</Label>
                    <Select
                      value={smeBusinessAge}
                      onChange={(e) => setSmeBusinessAge(e.target.value)}
                    >
                      <option value="all">Any Business Age</option>
                      <option value="2-15">🎯 2–15 Years (Prime SME Target)</option>
                      <option value="0-2">0–2 Years (Emerging / New)</option>
                      <option value="2-5">2–5 Years (Growing)</option>
                      <option value="5-10">5–10 Years (Established)</option>
                      <option value="10-15">10–15 Years (Established)</option>
                      <option value="15-20">15–20 Years (Mature)</option>
                      <option value="20-30">20–30 Years (Mature)</option>
                      <option value="30+">30+ Years (Highly Established)</option>
                    </Select>
                    <p className="text-[11px] text-ink-muted">
                      From official registration & claimed operating records.
                    </p>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label className="text-[12px] font-semibold text-ink">Min SME Quality Score</Label>
                    <Select
                      value={String(smeMinScore)}
                      onChange={(e) => setSmeMinScore(Number(e.target.value))}
                    >
                      <option value="0">Any Quality Score</option>
                      <option value="60">🛡️ 60+ (Qualified SME)</option>
                      <option value="75">⭐ 75+ (High Quality SME)</option>
                      <option value="85">💎 85+ (Elite Decision-Maker)</option>
                    </Select>
                    <p className="text-[11px] text-ink-muted">
                      100-pt validation score across WHOIS, website, & owner signals.
                    </p>
                  </div>

                  <div className="grid gap-3 border-t border-border/60 pt-3 sm:col-span-2 sm:grid-cols-2 xl:col-span-3">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={smeRequireDecisionMaker}
                        onChange={(e) => setSmeRequireDecisionMaker(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded accent-brand-600"
                      />
                      <span className="text-[11px] leading-tight font-medium text-ink">
                        <strong className="block text-brand-800 font-semibold">Require Decision-Maker</strong>
                        Skip gatekeepers (receptionist/dispatcher). Only Owner/CEO/Founder.
                      </span>
                    </label>

                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={smeExcludeEnterprise}
                        onChange={(e) => setSmeExcludeEnterprise(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded accent-rose-600"
                      />
                      <span className="text-[11px] leading-tight font-medium text-ink">
                        <strong className="block text-rose-800 font-semibold">Exclude 30+ yr & Enterprise</strong>
                        Skip 30+ yr companies and multi-branch franchises.
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>How many leads</Label>
                <Select
                  value={String(
                    leadCapacity != null && leadCapacity > 0
                      ? Math.min(targetLeadCount, leadCapacity)
                      : targetLeadCount,
                  )}
                  onChange={(e) => setTargetLeadCount(Number(e.target.value))}
                  disabled={leadCapacity === 0}
                >
                  {leadCapacity === 0 ? (
                    <option value={targetLeadCount}>0 leads available</option>
                  ) : (
                    [25, 50, 100, 250, 500, 1000]
                      .filter((n) => leadCapacity == null || n <= leadCapacity)
                      .concat(
                        leadCapacity != null &&
                          leadCapacity > 0 &&
                          ![25, 50, 100, 250, 500, 1000].includes(leadCapacity)
                          ? [leadCapacity]
                          : [],
                      )
                      .sort((a, b) => a - b)
                      .map((n) => (
                        <option key={n} value={n}>
                          {n} leads
                          {n >= 250 ? " (volume — faster rules scoring)" : ""}
                        </option>
                      ))
                  )}
                </Select>
                <p className="text-[11px] text-ink-muted">
                  {leadCapacity == null
                    ? "Limited by your remaining credits (1 credit per lead returned)."
                    : leadCapacity <= 0
                      ? "Lead limit reached — export existing leads or purchase credits on Billing."
                      : `You can generate up to ${leadCapacity} more lead${leadCapacity === 1 ? "" : "s"}. You are only charged for leads actually returned.`}
                </p>
              </div>

              <div className="flex items-end sm:col-span-2 lg:col-span-1">
                <Button
                  type="submit"
                  className="w-full"
                  loading={loading}
                  disabled={leadCapacity === 0}
                >
                  {loading ? (
                    "Verifying pipeline…"
                  ) : (
                    <>
                      <HiOutlineSparkles className="h-4 w-4" />
                      Generate Leads
                    </>
                  )}
                </Button>
              </div>
            </form>
            {error && (
              <div className="mt-4 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
                {error}
              </div>
            )}
            {filterNote && !error && (
              <div className="mt-4 rounded-lg border border-brand-500/25 bg-brand-500/08 px-3 py-2 text-sm text-ink">
                {filterNote}
              </div>
            )}
            {loading && (
              <div className="mt-5 space-y-3 rounded-2xl border border-brand-500/20 bg-brand-500/05 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
                    </span>
                    <p className="text-[13px] font-semibold text-ink">
                      {liveStatus
                        ? `Live Scraping: ${leads.length} of ${liveStatus.target} leads found`
                        : SEARCH_STAGES[
                            Math.min(Math.max(stage, 1), SEARCH_STAGES.length) - 1
                          ]?.label}
                    </p>
                  </div>
                  <span className="text-[13px] font-bold tabular-nums text-brand-700">
                    {Math.min(100, Math.round(progressPct))}%
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface)] ring-1 ring-brand-500/20">
                  <div
                    className="h-full rounded-full transition-[width] duration-300 ease-out"
                    style={{
                      width: `${Math.min(100, progressPct)}%`,
                      background:
                        "linear-gradient(90deg, #10b981 0%, #06b6d4 50%, #8b5cf6 100%)",
                    }}
                  />
                </div>
                {liveStatus?.placeName ? (
                  <p className="truncate text-[12px] text-ink-muted">
                    <span className="font-medium text-brand-600">Latest discovered:</span>{" "}
                    {liveStatus.placeName}
                  </p>
                ) : (
                  <p className="text-[12px] text-ink-muted">
                    Discovering places and verifying owners, emails, phones, and social directories...
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="animate-slide-right space-y-4">
          <Card className="border border-brand-500/15 bg-[var(--panel-solid)] shadow-[var(--shadow-card)]">
            <CardContent className="flex gap-3 py-4">
              <HiOutlineCpuChip className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="text-sm font-semibold text-ink">AI assist tip</p>
                <p className="mt-1 text-[12px] leading-relaxed text-ink-muted">
                  After results load, open a lead and use Outreach Studio — or ask
                  Expert for a cold email tailored to that business.
                </p>
                <Link
                  href="/ask-expert"
                  className="mt-2 inline-flex text-[12px] font-semibold text-brand-600 hover:underline"
                >
                  Open Ask Expert →
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {leads.length === 0 && !loading && !restoring && (
        <div className="mt-8">
          <SectionHeading
            title="Quick-start searches"
            description="One-click presets that fill Industry, State, City, and Radius — then hit Generate."
          />
          <div className="stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_SEARCHES.map((q, i) => (
              <PromptCard
                key={q.title}
                icon={HiOutlineBolt}
                title={q.title}
                description={q.description}
                delayIndex={i}
                onClick={() => applyQuick(q)}
              />
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {[
              {
                icon: HiOutlineCheckBadge,
                title: "Verified only",
                body: "We never invent phones or social URLs. Missing data shows Not Available.",
              },
              {
                icon: HiOutlineSparkles,
                title: "AI quality tiers",
                body: "Each lead is scored and tagged Hot, Warm, or Nurture for prioritization.",
              },
              {
                icon: HiOutlineFire,
                title: "Export ready",
                body: "CSV / Excel exports pull selected leads into your CRM or ads workflow.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="hover-lift rounded-xl border border-border bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]"
              >
                <f.icon className="h-5 w-5 text-brand-600" />
                <p className="mt-3 text-sm font-semibold text-ink">{f.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {restoring && leads.length === 0 && (
        <div className="mt-8 rounded-2xl border border-border/80 bg-[var(--surface)] p-6 text-center text-[13px] text-ink-muted">
          <HiOutlineArrowPath className="mx-auto mb-2 h-5 w-5 animate-spin text-brand-500" />
          Restoring your last search results…
        </div>
      )}

      {leads.length > 0 && (
        <div className="mt-8 animate-fade-up">
          {segmentSuccessMsg && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-emerald-900 shadow-sm dark:text-emerald-200">
              <div className="flex items-center gap-2">
                <HiOutlineCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold">{segmentSuccessMsg}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Link
                  href={savedSegmentId ? `/campaigns/new?segmentId=${savedSegmentId}` : "/campaigns/new"}
                  className="rounded-lg bg-brand-600 px-3.5 py-1.5 text-white transition hover:bg-brand-700 shadow-sm font-bold"
                >
                  Create Email Campaign 🚀
                </Link>
                <Link
                  href="/email/compose"
                  className="rounded-lg border border-emerald-600/30 bg-[var(--surface)] px-3 py-1.5 text-emerald-700 transition hover:bg-emerald-500/10 dark:text-emerald-300"
                >
                  Reach out in Compose →
                </Link>
                <Link
                  href="/leads"
                  className="rounded-lg border border-emerald-600/30 bg-[var(--surface)] px-3 py-1.5 text-emerald-700 transition hover:bg-emerald-500/10 dark:text-emerald-300"
                >
                  View in All Leads
                </Link>
              </div>
            </div>
          )}

          <LeadResultsHeader
            count={leads.length}
            hotCount={hotCount}
            avgScore={avgScore}
            actions={
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const rawIndustry = (industryMode === "preset" ? selectedIndustry : customIndustry).trim();
                    const todayStr = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short" }).format(new Date());
                    const ind = (industryMode === "preset" ? selectedIndustry : customIndustry) || "Contractors";
                    const loc =
                      locationScope === "country"
                        ? (getTierOneCountry(selectedCountry)?.name ?? selectedCountry)
                        : locationMode === "custom" && customLocation
                        ? customLocation
                        : city
                        ? `${city}${selectedState ? `, ${selectedState}` : ""}`
                        : selectedState || (getTierOneCountry(selectedCountry)?.name ?? selectedCountry);

                    setSegmentName(`${todayStr} – ${ind} – ${loc} (${leads.length} Leads)`);
                    setSegmentIndustry(ind);
                    setSegmentCountry(selectedCountry || "US");
                    setSegmentState(selectedState || "");
                    setSegmentCity(city || customLocation || "");
                    setSegmentWhen("today");
                    setSegmentError(null);
                    setShowSaveSegmentModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-brand-300 bg-brand-50/80 px-3.5 py-2 text-xs font-semibold text-brand-700 shadow-sm transition hover:bg-brand-100 hover:border-brand-400 dark:border-brand-500/30 dark:bg-brand-950/40 dark:text-brand-300 dark:hover:bg-brand-900/50"
                  title="Save current scraped leads as a named segment"
                >
                  <HiOutlineBookmark className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                  Save as Segment
                </button>
                <button
                  type="button"
                  onClick={() => void handleTripleCheckEmails()}
                  disabled={verifyingEmails || leads.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50/80 px-3.5 py-2 text-xs font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-100 hover:border-emerald-400 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/50 disabled:opacity-50"
                  title="Triple-check all emails (Syntax, MX records, SMTP mailbox handshake) and remove invalid ones"
                >
                  {verifyingEmails ? (
                    <HiOutlineArrowPath className="h-4 w-4 animate-spin text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <HiOutlineShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {verifyingEmails ? "Verifying All..." : "Verify All Emails"}
                </button>
                <ExportLeadsButtons
                  size="sm"
                  leadIds={
                    selected.size > 0
                      ? Array.from(selected)
                      : leads.map((l) => l.id)
                  }
                />
              </div>
            }
          />
          {verifyResultMsg && (
            <div
              className={`mb-4 flex items-center justify-between rounded-xl border p-3 text-xs ${
                verifyResultMsg.type === "error"
                  ? "border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-300"
                  : "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
              }`}
            >
              <div className="flex items-center gap-2">
                <HiOutlineShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="font-semibold">{verifyResultMsg.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setVerifyResultMsg(null)}
                className="ml-2 text-sm font-bold text-ink-muted hover:text-ink"
              >
                ✕
              </button>
            </div>
          )}

          {/* Section 08 & 10: Email Verification Filter Bar + Monitoring Stats */}
          {(() => {
            const safeLeads = leads.filter((l) => (l.emailStatus || "unknown") === "safe");
            const catchallLeads = leads.filter((l) => (l.emailStatus || "unknown") === "catchall");
            const roleLeads = leads.filter((l) => (l.emailStatus || "unknown") === "role");
            const invalidLeads = leads.filter((l) => (l.emailStatus || "unknown") === "invalid");
            const unknownLeads = leads.filter(
              (l) => !l.emailStatus || l.emailStatus === "unknown",
            );
            const verifiedTotal =
              safeLeads.length + catchallLeads.length + roleLeads.length + invalidLeads.length;
            const pctVerified =
              leads.length > 0 ? Math.round((verifiedTotal / leads.length) * 100) : 0;
            const pctSafe =
              verifiedTotal > 0 ? Math.round((safeLeads.length / verifiedTotal) * 100) : 0;

            const filteredDisplayLeads =
              emailStatusFilter === "all"
                ? leads
                : leads.filter((l) => (l.emailStatus || "unknown") === emailStatusFilter);

            return (
              <>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-[var(--surface)] px-4 py-3 text-xs shadow-[var(--shadow-soft)]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 font-semibold text-ink-muted">
                      Filter by Email Status:
                    </span>
                    {[
                      { id: "all", label: `All (${leads.length})`, dot: "bg-brand-500" },
                      {
                        id: "safe",
                        label: `Safe ✓ (${safeLeads.length})`,
                        dot: "bg-emerald-500",
                      },
                      {
                        id: "catchall",
                        label: `Catchall (${catchallLeads.length})`,
                        dot: "bg-amber-500",
                      },
                      {
                        id: "role",
                        label: `Role Acct (${roleLeads.length})`,
                        dot: "bg-orange-500",
                      },
                      {
                        id: "invalid",
                        label: `Invalid (${invalidLeads.length})`,
                        dot: "bg-rose-500",
                      },
                      {
                        id: "unknown",
                        label: `Unverified (${unknownLeads.length})`,
                        dot: "bg-slate-400",
                      },
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() =>
                          setEmailStatusFilter(
                            pill.id as
                              | "all"
                              | "safe"
                              | "catchall"
                              | "role"
                              | "invalid"
                              | "unknown",
                          )
                        }
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-semibold transition ${
                          emailStatusFilter === pill.id
                            ? "border-brand-600 bg-brand-600 text-white shadow-xs"
                            : "border-border bg-[var(--input-bg)] text-ink-muted hover:border-brand-300 hover:text-ink"
                        }`}
                      >
                        <span className={`h-2 w-2 rounded-full ${pill.dot}`} />
                        {pill.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-medium text-ink-muted">
                    <span>
                      Verified:{" "}
                      <strong className="text-ink">{pctVerified}%</strong>
                    </span>
                    {verifiedTotal > 0 && (
                      <span>
                        Safe Rate:{" "}
                        <strong className="text-emerald-700">{pctSafe}%</strong>
                      </span>
                    )}
                  </div>
                </div>

                <LeadResultsList
                  leads={filteredDisplayLeads}
                  openInNewTab={true}
                  profileHrefFor={(lead) => `/leads/${lead.id}?from=search`}
                />
              </>
            );
          })()}
        </div>
      )}

      {/* SAVE AS LEAD LIST / SEGMENT MODAL */}
      {showSaveSegmentModal && (() => {
        const totalScraped = leads.length;
        const validEmailLeads = leads.filter((l) => Boolean(l.email && l.email.includes("@")));
        const uniqueEmailSet = new Set(validEmailLeads.map((l) => l.email!.trim().toLowerCase()));
        const uniqueEmailCount = uniqueEmailSet.size;
        const duplicateCount = validEmailLeads.length - uniqueEmailCount;

        async function submitSegment(andLaunchCampaign: boolean = false, verifiedOnly: boolean = false) {
          if (!segmentName.trim()) {
            setSegmentError("Please enter a name for the segment.");
            return;
          }
          setSavingSegment(true);
          setSegmentError(null);
          try {
            const leadsToSave = verifiedOnly
              ? leads.filter((l) => l.verificationStatus !== "invalid" && Boolean(l.email && l.email.includes("@")))
              : leads;
            const leadIds = leadsToSave.map((l) => l.id);
            const count = leadsToSave.length;
            const finalName = verifiedOnly
              ? `${segmentName.replace(/_verified$/i, "").trim()}_verified`
              : segmentName.trim();

            const res = await fetch("/api/segments", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name: finalName,
                industry: segmentIndustry.trim() || null,
                country: segmentCountry || "US",
                state: segmentState.trim() || null,
                city: segmentCity.trim() || null,
                leadCount: count,
                leadIds,
                when: segmentWhen || "today",
                tier: null,
                strength: null,
                q: null,
                sort: "newest",
              }),
            });
            const data = await res.json();
            if (!res.ok) {
              setSegmentError(data.error || "Failed to save segment");
              return;
            }
            if (data.segment?.id) {
              setSavedSegmentId(data.segment.id);
            }
            setShowSaveSegmentModal(false);
            setSegmentSuccessMsg(
              verifiedOnly
                ? `Verified segment "${finalName}" saved with ${count} leads! (Full list with phone numbers is preserved)`
                : `Segment "${finalName}" saved with ${count} leads!`,
            );
            setTimeout(() => setSegmentSuccessMsg(null), 8000);

            if (andLaunchCampaign && data.segment?.id) {
              router.push(`/campaigns/new?segmentId=${data.segment.id}`);
            }
          } catch {
            setSegmentError("Failed to save segment. Please try again.");
          } finally {
            setSavingSegment(false);
          }
        }

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
            <div
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-[var(--surface)] shadow-2xl animate-scale-up"
              role="dialog"
              aria-modal="true"
              aria-label="Save segment"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400">
                    <HiOutlineBookmark className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold text-ink">Save as Lead List / Segment</h3>
                    <p className="text-[12px] text-ink-muted">
                      Save and organize these scraped leads with full list metadata and email duplicate protection.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSaveSegmentModal(false)}
                  className="rounded-lg p-1.5 text-ink-muted hover:bg-[var(--input-bg)]"
                >
                  <HiOutlineXMark className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4 px-5 py-4 max-h-[75vh] overflow-y-auto">
                {/* Deduplication & Summary Banner */}
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/60 p-3 text-xs text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-500/20">
                  <div className="flex items-center justify-between font-bold mb-1">
                    <span className="flex items-center gap-1.5">
                      <HiOutlineSparkles className="h-4 w-4 text-emerald-600" />
                      Email Deduplication &amp; Hygiene Active
                    </span>
                    <span className="text-[11px] bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded-full font-semibold">
                      {totalScraped} Total Leads
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] mt-1.5">
                    <span className="font-semibold text-emerald-800 dark:text-emerald-200">
                      ✓ {uniqueEmailCount} Unique Emailable Leads
                    </span>
                    <span className="text-ink-muted">·</span>
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {duplicateCount > 0 ? `🛡️ ${duplicateCount} Duplicate(s) Filtered` : "🛡️ 0 Duplicates Detected"}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-emerald-500/20 pt-2">
                    <span className="text-[11px] text-ink-muted">
                      Triple-check mailboxes &amp; flag dead emails:
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleTripleCheckEmails()}
                      disabled={verifyingEmails}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-50"
                    >
                      {verifyingEmails ? (
                        <HiOutlineArrowPath className="h-3 w-3 animate-spin" />
                      ) : (
                        <HiOutlineShieldCheck className="h-3 w-3" />
                      )}
                      {verifyingEmails ? "Verifying..." : "Triple-Check Now"}
                    </button>
                  </div>
                </div>

                {/* Custom List Name */}
                <div>
                  <label className="block text-[12px] font-bold text-ink mb-1">
                    Custom List Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={segmentName}
                    onChange={(e) => setSegmentName(e.target.value)}
                    placeholder="e.g. 29 Sep – Roofing – Florida (50 Leads)"
                    className="saas-input w-full font-semibold text-xs"
                    disabled={savingSegment}
                    autoFocus
                  />
                  <p className="mt-1 text-[11px] text-ink-muted">
                    Format: Date – Industry – Location – Lead Count
                  </p>
                </div>

                {/* Industry & Country Grid */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[12px] font-semibold text-ink mb-1">
                      Industry / Trade
                    </label>
                    <input
                      type="text"
                      value={segmentIndustry}
                      onChange={(e) => setSegmentIndustry(e.target.value)}
                      placeholder="e.g. Roofing, HVAC, Plumbing"
                      className="saas-input w-full text-xs"
                      disabled={savingSegment}
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-ink mb-1">
                      Target Country
                    </label>
                    <select
                      value={segmentCountry}
                      onChange={(e) => setSegmentCountry(e.target.value)}
                      className="saas-input w-full text-xs font-medium"
                      disabled={savingSegment}
                    >
                      <option value="US">United States (US)</option>
                      <option value="CA">Canada (CA)</option>
                      <option value="GB">United Kingdom (UK)</option>
                      <option value="AU">Australia (AU)</option>
                      <option value="NZ">New Zealand (NZ)</option>
                    </select>
                  </div>
                </div>

                {/* State & City Grid */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[12px] font-semibold text-ink mb-1">
                      State / Province
                    </label>
                    <input
                      type="text"
                      value={segmentState}
                      onChange={(e) => setSegmentState(e.target.value)}
                      placeholder="e.g. Florida, Texas, California"
                      className="saas-input w-full text-xs"
                      disabled={savingSegment}
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-ink mb-1">
                      City / Location
                    </label>
                    <input
                      type="text"
                      value={segmentCity}
                      onChange={(e) => setSegmentCity(e.target.value)}
                      placeholder="e.g. Miami, Dallas, Austin"
                      className="saas-input w-full text-xs"
                      disabled={savingSegment}
                    />
                  </div>
                </div>

                {segmentError && (
                  <p className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-2.5 text-xs font-semibold text-rose-700">
                    {segmentError}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3.5 bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => setShowSaveSegmentModal(false)}
                  className="rounded-xl border border-border px-4 py-2 text-[12px] font-semibold text-ink transition hover:bg-[var(--input-bg)]"
                  disabled={savingSegment}
                >
                  Cancel
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void submitSegment(false, false)}
                    disabled={savingSegment || !segmentName.trim()}
                    className="rounded-xl border border-border bg-[var(--input-bg)] px-3 py-2 text-[12px] font-semibold text-ink transition hover:bg-[var(--surface)] disabled:opacity-50"
                    title="Save all leads with phone numbers preserved for calls & SMS"
                  >
                    {savingSegment ? "Saving…" : `Save Full List (${totalScraped})`}
                  </button>

                  <button
                    type="button"
                    onClick={() => void submitSegment(false, true)}
                    disabled={savingSegment || !segmentName.trim()}
                    className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-[12px] font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300 disabled:opacity-50"
                    title="Save verified deliverable leads as a _verified segment"
                  >
                    <HiOutlineShieldCheck className="h-3.5 w-3.5" />
                    {savingSegment ? "Saving…" : "Save Verified (_verified)"}
                  </button>

                  <button
                    type="button"
                    onClick={() => void submitSegment(true, true)}
                    disabled={savingSegment || !segmentName.trim()}
                    className="outreach-only rounded-xl bg-brand-600 px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-50"
                  >
                    🚀 Save &amp; Launch Campaign
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
