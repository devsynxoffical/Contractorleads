import { outreachRestored } from "@/lib/outreach-nav";
import { NextResponse } from "next/server";
import { processDueEnrollments } from "@/lib/email-automation";
import { bearerToken, secretsMatch } from "@/lib/rate-limit";

/**
 * Process due nurture-sequence follow-up emails for all users.
 * Secure with CRON_SECRET (Authorization: Bearer <secret>).
 * Call hourly from Railway cron, cron-job.org, or similar.
 */
export async function GET(request: Request) {
  // Outreach is retired: no scheduled sending unless it is switched back on.
  if (!outreachRestored()) {
    return NextResponse.json({ ok: true, skipped: "outreach retired" });
  }
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "CRON_SECRET is not configured" },
      { status: 503 },
    );
  }

  // Header only: a `?secret=` would end up in access logs and Referer headers.
  if (!secretsMatch(bearerToken(request), secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const results = await processDueEnrollments({ take: 100 });
  const sent = results.filter((r) => "sent" in r && r.sent).length;
  const errors = results.filter((r) => "error" in r && r.error).length;

  return NextResponse.json({
    ok: true,
    processed: results.length,
    sent,
    errors,
  });
}

export async function POST(request: Request) {
  return GET(request);
}
