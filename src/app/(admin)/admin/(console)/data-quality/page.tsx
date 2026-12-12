"use client";

import { useEffect, useState } from "react";
import { AdminPageHeader } from "@/components/admin/admin-shell";
import type { DataQualityReport, QualityWindow } from "@/lib/admin-data-quality";

const ROWS: Array<{
  key: keyof Omit<QualityWindow, "key" | "label" | "total">;
  label: string;
  help: string;
}> = [
  { key: "withPhone", label: "Phone", help: "Lead has a phone number" },
  { key: "withEmail", label: "Email", help: "Lead has any email" },
  {
    key: "withUsableEmail",
    label: "Usable email",
    help: "Has an email that is not marked invalid",
  },
  {
    key: "emailChecked",
    label: "Email checked",
    help: "Email has been through a domain or mailbox check",
  },
  {
    key: "emailInvalid",
    label: "Email invalid",
    help: "Domain does not exist or does not accept mail",
  },
  {
    key: "mailboxConfirmed",
    label: "Mailbox confirmed",
    help: "The mail server confirmed this exact address exists",
  },
  {
    key: "withOwnerEmail",
    label: "Owner email",
    help: "A personal address for the owner or decision maker",
  },
  { key: "withOwner", label: "Owner name", help: "A named owner or decision maker" },
  {
    key: "withOwnerLinkedIn",
    label: "Owner LinkedIn",
    help: "The owner's personal LinkedIn profile",
  },
  { key: "withWebsite", label: "Website", help: "Lead has a website" },
  {
    key: "passesBar",
    label: "Passes quality bar",
    help: "Has a phone or a usable email. Charged one credit in a search",
  },
  {
    key: "failsBar",
    label: "Fails quality bar",
    help: "No phone and no usable email. Given free in a search",
  },
];

function pct(part: number, total: number) {
  if (!total) return "0%";
  return `${((part / total) * 100).toFixed(1)}%`;
}

export default function AdminDataQualityPage() {
  const [report, setReport] = useState<DataQualityReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [tick, setTick] = useState(0);

  function refresh() {
    setLoading(true);
    setTick((t) => t + 1);
  }

  useEffect(() => {
    let alive = true;
    fetch("/api/admin/data-quality", { cache: "no-store" })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Could not load");
        if (alive) {
          setReport(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (alive) setError(err instanceof Error ? err.message : "Could not load");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [tick]);

  return (
    <div>
      <AdminPageHeader
        title="Data quality"
        description="How complete the leads are. Each figure is the share of leads created in that period that carry the field."
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="rounded-xl bg-brand-600 px-4 py-2 text-[12px] font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Loading" : "Refresh"}
        </button>
        {report && (
          <p className="text-[12px] text-ink-muted">
            Counted {new Date(report.generatedAt).toLocaleString()}
          </p>
        )}
      </div>

      {error && (
        <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          {error}
        </p>
      )}

      {report && (
        <>
          <div className="overflow-x-auto rounded-2xl border border-border/80 bg-[var(--surface)] shadow-[var(--shadow-card)]">
            <table className="w-full min-w-[720px] text-left text-[13px]">
              <thead className="border-b border-border bg-[#faf8fc] text-[11px] uppercase tracking-wide text-ink-faint">
                <tr>
                  <th className="px-4 py-3">Field</th>
                  {report.windows.map((w) => (
                    <th key={w.key} className="px-4 py-3">
                      {w.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border/60 font-semibold">
                  <td className="px-4 py-3">Leads created</td>
                  {report.windows.map((w) => (
                    <td key={w.key} className="px-4 py-3 tabular-nums">
                      {w.total.toLocaleString()}
                    </td>
                  ))}
                </tr>
                {ROWS.map((row) => (
                  <tr key={row.key} className="border-t border-border/60">
                    <td className="px-4 py-3">
                      <p className="font-medium">{row.label}</p>
                      <p className="text-[11px] text-ink-muted">{row.help}</p>
                    </td>
                    {report.windows.map((w) => (
                      <td key={w.key} className="px-4 py-3 tabular-nums">
                        <span className="font-semibold">{pct(w[row.key], w.total)}</span>
                        <span className="ml-2 text-[11px] text-ink-muted">
                          {w[row.key].toLocaleString()}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-2xl border border-border/80 bg-[var(--surface)] p-4 text-[13px] shadow-[var(--shadow-card)]">
            <p className="font-semibold">Leads unlocked in the last 30 days</p>
            <p className="mt-1 text-ink-muted">
              Charged: {report.unlocksLast30.paid.toLocaleString()}. Free
              (failed the quality bar): {report.unlocksLast30.free.toLocaleString()}.
            </p>
          </div>

          <div className="mt-4 rounded-2xl border border-border/80 bg-[var(--surface)] p-4 text-[13px] shadow-[var(--shadow-card)]">
            <p className="font-semibold">Mismatch checks</p>
            <p className="mt-1 text-ink-muted">
              Stored data that does not agree with itself, across the{" "}
              {report.mismatches.examined.toLocaleString()} most recent leads
              that carry owner data. Every number should be zero.
            </p>
            <ul className="mt-3 space-y-1.5">
              {(
                [
                  ["Owner name is not a person", report.mismatches.ownerNotAPerson],
                  ["Owner email on a different domain than the website", report.mismatches.ownerEmailOffDomain],
                  ["Owner LinkedIn does not contain the owner's name", report.mismatches.linkedinNameMismatch],
                  ["Main email on a different company domain than the website", report.mismatches.emailOffDomain],
                  ["Leads with stored owner data held back from the lead page and exports", report.mismatches.ownerDataWithheld],
                ] as Array<[string, number]>
              ).map(([label, count]) => (
                <li key={label} className="flex items-center justify-between gap-4">
                  <span>{label}</span>
                  <span
                    className={
                      count === 0
                        ? "font-semibold tabular-nums text-ink-muted"
                        : "font-semibold tabular-nums text-red-600"
                    }
                  >
                    {count.toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
