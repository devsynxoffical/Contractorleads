"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { EnrollEmailSequenceButton } from "@/components/leads/enroll-email-sequence-button";
import { cn } from "@/lib/utils";
import { LEAD_STATUSES } from "@/lib/constants";
import {
  LEAD_STRENGTH_FILTERS,
  LEAD_TIER_FILTERS,
  LEAD_WHEN_FILTERS,
  matchesStrengthFilter,
  matchesTierFilter,
  matchesWhenFilter,
} from "@/lib/lead-date-filters";
import {
  HiOutlineBookmark,
  HiOutlineEnvelope,
  HiXMark,
  HiOutlineLightBulb,
  HiOutlineSparkles,
  HiOutlineDocumentArrowUp,
} from "react-icons/hi2";
import { OUTREACH_HOOKS } from "@/lib/outreach-hooks";
import {
  AddonLockNotice,
  isMessagingAddonLocked,
} from "@/components/billing/addon-lock-notice";
import { SpreadsheetImporter } from "@/components/campaigns/spreadsheet-importer";

type SavedLeadRow = {
  id: string;
  status: string;
  favorite: boolean;
  savedAt: string;
  lead: {
    id: string;
    businessName: string;
    address: string | null;
    email: string | null;
    industry: string | null;
    qualityTier: string | null;
    leadScore: number;
  };
};

type Mailbox = { id: string; label: string; fromEmail: string; isDefault: boolean };

type SendResult = {
  leadId: string;
  businessName: string;
  status: "sent" | "skipped" | "failed";
  reason?: string;
};

const VARS = ["businessName", "firstName", "city", "industry", "myName", "myCompany"];

function FilterSelect({
  label,
  value,
  onChange,
  children,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-1 text-[11px] font-medium text-ink-muted",
        className,
      )}
    >
      <span className="truncate">{label}</span>
      <select
        className="saas-input h-10 w-full min-w-0 text-[13px]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {children}
      </select>
    </label>
  );
}

type Segment = {
  id: string;
  name: string;
  industry: string | null;
  when: string | null;
  tier: string | null;
  strength: string | null;
  q: string | null;
  sort: string | null;
};

export function SavedLeadsManager({
  leads,
  categories,
  hasAddon = true,
  addonPriceUsd = 0,
  mailboxes,
}: {
  leads: SavedLeadRow[];
  categories: string[];
  hasAddon?: boolean;
  addonPriceUsd?: number;
  mailboxes: Mailbox[];
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [localLeads, setLocalLeads] = useState<SavedLeadRow[]>(leads);
  const [industryFilter, setIndustryFilter] = useState("all");
  const [whenFilter, setWhenFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [strengthFilter, setStrengthFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [emailFilter, setEmailFilter] = useState("all");
  const [segments, setSegments] = useState<Segment[]>([]);
  const [selectedSegmentId, setSelectedSegmentId] = useState<string>("");
  const [activeHookId, setActiveHookId] = useState<number | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [datasheetOpen, setDatasheetOpen] = useState(false);
  const [waterfallCreditCost, setWaterfallCreditCost] = useState<number>(2);
  const [enrichingLeadId, setEnrichingLeadId] = useState<string | null>(null);
  const [enrichNotice, setEnrichNotice] = useState<string | null>(null);
  const [subject, setSubject] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [smtpAccountId, setSmtpAccountId] = useState(
    mailboxes.find((m) => m.isDefault)?.id || mailboxes[0]?.id || "",
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<{
    sent: number;
    skipped: number;
    failed: number;
    results: SendResult[];
  } | null>(null);
  const router = useRouter();

  function applyHook(hookId: number) {
    setActiveHookId(hookId);
    const hook = OUTREACH_HOOKS.find((h) => h.id === hookId);
    if (!hook) return;
    setSubject(hook.subject);
    setBodyText(hook.body);
  }

  useEffect(() => {
    setLocalLeads(leads);
  }, [leads]);

  useEffect(() => {
    fetch("/api/leads/waterfall-enrich")
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.creditCostPerLead === "number") {
          setWaterfallCreditCost(d.creditCostPerLead);
        }
      })
      .catch(() => {});
  }, []);

  async function waterfallEnrichLead(leadId: string) {
    setEnrichingLeadId(leadId);
    setEnrichNotice(null);
    try {
      const res = await fetch(`/api/leads/${leadId}/enrich-waterfall`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        setEnrichNotice(data.error || "Waterfall enrichment failed");
        return;
      }
      if (data.lead?.email) {
        setLocalLeads((prev) =>
          prev.map((row) =>
            row.lead.id === leadId
              ? {
                  ...row,
                  lead: {
                    ...row.lead,
                    email: data.lead.email,
                  },
                }
              : row,
          ),
        );
      }
      setEnrichNotice(data.message || "Waterfall enrichment complete");
    } catch {
      setEnrichNotice("Waterfall enrichment failed");
    } finally {
      setEnrichingLeadId(null);
    }
  }

  useEffect(() => {
    fetch("/api/segments")
      .then((r) => r.json())
      .then((d) => {
        if (d.segments && Array.isArray(d.segments)) setSegments(d.segments);
      })
      .catch(() => {});
  }, []);

  function applySegment(segId: string) {
    setSelectedSegmentId(segId);
    if (!segId) return;
    const seg = segments.find((s) => s.id === segId);
    if (!seg) return;
    if (seg.industry) setIndustryFilter(seg.industry);
    if (seg.when) setWhenFilter(seg.when);
    if (seg.tier) setTierFilter(seg.tier);
    if (seg.strength) setStrengthFilter(seg.strength);
  }

  useEffect(() => {
    if (!mailboxes.length) {
      setSmtpAccountId("");
      return;
    }
    setSmtpAccountId((current) => {
      if (current && mailboxes.some((m) => m.id === current)) return current;
      return mailboxes.find((m) => m.isDefault)?.id || mailboxes[0].id;
    });
  }, [mailboxes]);

  function clearFilters() {
    setSelectedSegmentId("");
    setIndustryFilter("all");
    setWhenFilter("all");
    setTierFilter("all");
    setStrengthFilter("all");
    setStatusFilter("all");
    setEmailFilter("all");
    setSelected(new Set());
  }

  const filteredLeads = useMemo(() => {
    return localLeads.filter((s) => {
      if (
        industryFilter !== "all" &&
        s.lead.industry?.toLowerCase() !== industryFilter.toLowerCase()
      ) {
        return false;
      }
      if (!matchesWhenFilter(s.savedAt, whenFilter)) return false;
      if (!matchesTierFilter(s.lead.qualityTier, tierFilter)) return false;
      if (!matchesStrengthFilter(s.lead.leadScore, strengthFilter)) return false;
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (emailFilter === "has" && !s.lead.email) return false;
      if (emailFilter === "missing" && s.lead.email) return false;
      return true;
    });
  }, [
    localLeads,
    industryFilter,
    whenFilter,
    tierFilter,
    strengthFilter,
    statusFilter,
    emailFilter,
  ]);

  const filtersActive =
    industryFilter !== "all" ||
    whenFilter !== "all" ||
    tierFilter !== "all" ||
    strengthFilter !== "all" ||
    statusFilter !== "all" ||
    emailFilter !== "all";

  const selectableIds = useMemo(
    () => filteredLeads.filter((l) => l.lead.email).map((l) => l.lead.id),
    [filteredLeads],
  );
  const allSelected =
    selectableIds.length > 0 && selectableIds.every((id) => selected.has(id));

  function toggle(leadId: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(leadId)) next.delete(leadId);
      else next.add(leadId);
      return next;
    });
  }

  function toggleAll() {
    setSelected(allSelected ? new Set() : new Set(selectableIds));
  }

  // Flipped to true when the server answers 402 messaging_addon_required.
  const [addonLocked, setAddonLocked] = useState(!hasAddon);

  async function send() {
    setBusy(true);
    setError(null);
    setResults(null);
    try {
      const res = await fetch("/api/leads/bulk-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadIds: [...selected],
          subject,
          body: bodyText,
          smtpAccountId: smtpAccountId || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        if (isMessagingAddonLocked(res, json)) {
          setAddonLocked(true);
          return;
        }
        throw new Error(json.error || "Bulk send failed");
      }
      setResults({
        sent: json.sent,
        skipped: json.skipped,
        failed: json.failed,
        results: json.results ?? [],
      });
      if (json.sent > 0) setSelected(new Set());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Bulk send failed");
    } finally {
      setBusy(false);
    }
  }

  const selectedCount = selected.size;

  return (
    <div className="space-y-3">
      {enrichNotice && (
        <div className="flex items-center justify-between rounded-xl border border-brand-200 bg-brand-50/70 px-4 py-2.5 text-xs font-medium text-brand-900">
          <span>{enrichNotice}</span>
          <button
            type="button"
            onClick={() => setEnrichNotice(null)}
            className="text-brand-600 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}
      {localLeads.length > 0 ? (
        <div className="space-y-3 rounded-xl border border-border bg-[var(--surface)] px-4 py-3">
          {segments.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-border">
              <span className="text-[11px] font-semibold text-brand-900 flex items-center gap-1">
                <HiOutlineBookmark className="h-3.5 w-3.5 text-brand-600" />
                Segments:
              </span>
              {segments.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => applySegment(selectedSegmentId === s.id ? "" : s.id)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-[11px] font-medium transition",
                    selectedSegmentId === s.id
                      ? "bg-brand-600 text-white font-semibold shadow-sm"
                      : "bg-[var(--input-bg)] text-ink-muted hover:text-ink hover:bg-brand-50",
                  )}
                >
                  🎯 {s.name}
                </button>
              ))}
            </div>
          )}
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end">
            <div className="grid min-w-0 flex-1 grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
              <FilterSelect
                label="Saved"
                value={whenFilter}
                onChange={(value) => {
                  setWhenFilter(value);
                  setSelected(new Set());
                }}
              >
                {LEAD_WHEN_FILTERS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </FilterSelect>

              <FilterSelect
                label="Quality tier"
                value={tierFilter}
                onChange={(value) => {
                  setTierFilter(value);
                  setSelected(new Set());
                }}
              >
                {LEAD_TIER_FILTERS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </FilterSelect>

              <FilterSelect
                label="Lead score"
                value={strengthFilter}
                onChange={(value) => {
                  setStrengthFilter(value);
                  setSelected(new Set());
                }}
              >
                {LEAD_STRENGTH_FILTERS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </FilterSelect>

              <FilterSelect
                label="Pipeline status"
                value={statusFilter}
                onChange={(value) => {
                  setStatusFilter(value);
                  setSelected(new Set());
                }}
              >
                <option value="all">Any status</option>
                {LEAD_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </FilterSelect>

              <FilterSelect
                label="Email"
                value={emailFilter}
                onChange={(value) => {
                  setEmailFilter(value);
                  setSelected(new Set());
                }}
              >
                <option value="all">All leads</option>
                <option value="has">Has email</option>
                <option value="missing">No email</option>
              </FilterSelect>

              {categories.length > 0 ? (
                <FilterSelect
                  label="Service / industry"
                  value={industryFilter}
                  onChange={(value) => {
                    setIndustryFilter(value);
                    setSelected(new Set());
                  }}
                >
                  <option value="all">All services ({leads.length})</option>
                  {categories.map((c) => {
                    const count = leads.filter(
                      (l) =>
                        l.lead.industry?.toLowerCase() === c.toLowerCase(),
                    ).length;
                    return (
                      <option key={c} value={c}>
                        {c} ({count})
                      </option>
                    );
                  })}
                </FilterSelect>
              ) : null}
            </div>

            {filtersActive ? (
              <button
                type="button"
                onClick={clearFilters}
                className="h-10 shrink-0 self-stretch rounded-xl border border-border px-3 text-[12px] font-semibold text-brand-600 transition hover:bg-brand-50 lg:self-end"
              >
                Clear
              </button>
            ) : null}
          </div>

          {filtersActive ? (
            <p className="text-[12px] text-ink-muted">
              Showing {filteredLeads.length} of {leads.length} saved lead
              {leads.length === 1 ? "" : "s"}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
            <label className="flex items-center gap-2 text-[13px] font-medium text-ink">
              <input
                type="checkbox"
                className="h-5 w-5 accent-brand-600"
                checked={allSelected}
                onChange={toggleAll}
                disabled={!selectableIds.length}
              />
              {selectedCount > 0
                ? `${selectedCount} selected`
                : emailFilter === "has" || filtersActive
                  ? "Select all with email (filtered)"
                  : "Select all with email"}
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setDatasheetOpen(true)}
                className="border border-brand-200 text-brand-700 bg-white hover:bg-brand-50"
              >
                <HiOutlineDocumentArrowUp className="h-4 w-4" />
                Upload Datasheet &amp; Enrich ({waterfallCreditCost} cr)
              </Button>
              <Link
                href={
                  selectedSegmentId
                    ? `/campaigns/new?segmentId=${selectedSegmentId}`
                    : `/campaigns/new`
                }
              >
                <Button
                  size="sm"
                  variant="secondary"
                  className="border border-brand-300 text-brand-700 bg-brand-50/50 hover:bg-brand-100/70"
                >
                  🚀 Launch Outreach Campaign
                </Button>
              </Link>
              <Button
                className="outreach-only"
                size="sm"
                disabled={selectedCount === 0}
                onClick={() => {
                  setResults(null);
                  setError(null);
                  setComposeOpen(true);
                }}
              >
                <HiOutlineEnvelope className="h-4 w-4" />
                Email {selectedCount || ""} lead{selectedCount === 1 ? "" : "s"} (Free)
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid gap-3">
        {filteredLeads.map((s) => {
          const checked = selected.has(s.lead.id);
          const emailable = Boolean(s.lead.email);
          return (
            <Card
              key={s.id}
              role="link"
              tabIndex={0}
              onClick={() => router.push(`/leads/${s.lead.id}?from=saved`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push(`/leads/${s.lead.id}?from=saved`);
                }
              }}
              className={cn(
                "cursor-pointer border-border shadow-[var(--shadow-card)] transition hover:border-brand-200 hover:bg-brand-50/40",
                checked && "border-brand-300 ring-1 ring-brand-200",
              )}
            >
              <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <input
                    type="checkbox"
                    className="h-5 w-5 shrink-0 accent-brand-600 disabled:opacity-40"
                    checked={checked}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => toggle(s.lead.id)}
                    disabled={!emailable}
                    title={emailable ? "Select for bulk email" : "No email address"}
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{s.lead.businessName}</p>
                    <p className="mt-1 text-sm text-ink-muted">
                      {[s.lead.industry, s.lead.address].filter(Boolean).join(" · ") ||
                        "—"}
                    </p>
                  </div>
                </div>
                <div
                  className="flex flex-wrap items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                >
                  <Badge>
                    {LEAD_STATUSES.find((st) => st.value === s.status)?.label ??
                      s.status}
                  </Badge>
                  {s.favorite && <Badge variant="brand">Favorite</Badge>}
                  <span className="text-sm font-semibold tabular-nums text-brand-600">
                    Score {s.lead.leadScore}
                  </span>
                  {!emailable && (
                    <button
                      type="button"
                      disabled={enrichingLeadId === s.lead.id}
                      onClick={() => waterfallEnrichLead(s.lead.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-brand-300 bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700 transition hover:bg-brand-100 disabled:opacity-50"
                    >
                      <HiOutlineSparkles className="h-3.5 w-3.5" />
                      {enrichingLeadId === s.lead.id
                        ? "Enriching…"
                        : `Waterfall Enrich (${waterfallCreditCost} cr)`}
                    </button>
                  )}
                  <EnrollEmailSequenceButton
                    savedLeadId={s.id}
                    hasEmail={emailable}
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
        {!filteredLeads.length && leads.length > 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-10 text-center text-sm text-ink-muted">
              No saved leads match these filters.{" "}
              <button
                type="button"
                onClick={clearFilters}
                className="font-semibold text-brand-600 hover:underline"
              >
                Clear filters
              </button>
            </CardContent>
          </Card>
        ) : null}
        {!leads.length && (
          <Card className="border-dashed">
            <CardContent className="py-10 text-center text-sm text-ink-muted">
              No saved leads yet. Run a search and save your best matches.
            </CardContent>
          </Card>
        )}
      </div>

      {composeOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-[var(--surface)] shadow-xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <div>
                <h3 className="text-[15px] font-semibold text-ink">
                  Email {selectedCount} lead{selectedCount === 1 ? "" : "s"}
                </h3>
                <p className="text-[12px] text-ink-muted">
                  Personalize with variables — each lead gets their own values.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                className="rounded-lg p-1.5 text-ink-muted hover:bg-[var(--input-bg)]"
              >
                <HiXMark className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-4 overflow-y-auto px-5 py-4">
              {segments.length > 0 && (
                <label className="block text-[12px]">
                  <span className="font-medium text-ink-muted flex items-center gap-1">
                    <HiOutlineBookmark className="h-3.5 w-3.5 text-brand-600" />
                    Target Lead Segment
                  </span>
                  <select
                    className="saas-input mt-1"
                    value={selectedSegmentId}
                    onChange={(e) => applySegment(e.target.value)}
                    disabled={busy}
                  >
                    <option value="">Current Selection ({selectedCount} leads selected)</option>
                    {segments.map((s) => (
                      <option key={s.id} value={s.id}>
                        🎯 {s.name} {s.industry ? `· ${s.industry}` : ""} {s.when && s.when !== "all" ? `(${s.when})` : ""}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {mailboxes.length ? (
                <label className="block text-[12px]">
                  <span className="font-medium text-ink-muted">Send from</span>
                  <select
                    className="saas-input mt-1"
                    value={smtpAccountId}
                    onChange={(e) => setSmtpAccountId(e.target.value)}
                    disabled={busy}
                  >
                    {mailboxes.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label} · {m.fromEmail}
                        {m.isDefault ? " (default)" : ""}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[12px] text-amber-900">
                  Add an SMTP mailbox under{" "}
                  <Link href="/setup/email" className="font-semibold underline">
                    Setup → Email &amp; SMTP
                  </Link>{" "}
                  to send.
                </p>
              )}

              {/* Outreach Hooks Selector */}
              <div className="rounded-xl border border-brand-200/80 bg-brand-50/50 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-900 flex items-center gap-1.5">
                    <HiOutlineLightBulb className="h-4 w-4 text-amber-500" />
                    Outreach Angle / Hooks:
                  </span>
                  <span className="text-[10.5px] text-ink-muted">1-click insert proven angle</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {OUTREACH_HOOKS.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => applyHook(h.id)}
                      className={cn(
                        "rounded-lg px-2.5 py-1 text-[11px] font-semibold transition border",
                        activeHookId === h.id
                          ? "bg-brand-600 text-white border-brand-600 shadow-xs"
                          : "bg-white text-brand-900 border-brand-200/80 hover:bg-brand-100/70",
                      )}
                      title={h.shortDesc}
                    >
                      🪝 {h.badge}: {h.label.split(":")[1]?.trim()}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block text-[12px]">
                <span className="font-medium text-ink-muted">Subject</span>
                <input
                  className="saas-input mt-1"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Quick question for {{businessName}}"
                  disabled={busy}
                />
              </label>

              <label className="block text-[12px]">
                <span className="font-medium text-ink-muted">Message</span>
                <Textarea
                  className="mt-1 min-h-[160px]"
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder={"Hi {{firstName}},\n\nI came across {{businessName}} in {{city}} and…\n\n{{myName}}\n{{myCompany}}"}
                  disabled={busy}
                />
              </label>

              <div className="flex flex-wrap gap-1.5">
                {VARS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setBodyText((b) => `${b}{{${v}}}`)}
                    className="rounded-md border border-border bg-[var(--input-bg)] px-2 py-1 font-mono text-[11px] text-ink-muted hover:border-brand-200 hover:text-brand-600"
                  >
                    {`{{${v}}}`}
                  </button>
                ))}
              </div>

              {addonLocked ? <AddonLockNotice feature="email" compact /> : null}

              {error ? (
                <p className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-[13px] text-rose-700">
                  {error}
                </p>
              ) : null}

              {results ? (
                <div className="rounded-xl border border-border bg-[var(--input-bg)] px-3 py-3 text-[13px]">
                  <p className="font-semibold text-ink">
                    Sent {results.sent} · Skipped {results.skipped} · Failed{" "}
                    {results.failed}
                  </p>
                  {results.results.some((r) => r.status !== "sent") ? (
                    <ul className="mt-2 max-h-32 space-y-1 overflow-y-auto text-[12px] text-ink-muted">
                      {results.results
                        .filter((r) => r.status !== "sent")
                        .map((r) => (
                          <li key={r.leadId}>
                            {r.businessName}: {r.status}
                            {r.reason ? ` — ${r.reason}` : ""}
                          </li>
                        ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-border px-5 py-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setComposeOpen(false)}
                disabled={busy}
              >
                {results ? "Close" : "Cancel"}
              </Button>
              <Button
                size="sm"
                loading={busy}
                disabled={
                  busy ||
                  !mailboxes.length ||
                  !subject.trim() ||
                  !bodyText.trim() ||
                  selectedCount === 0
                }
                onClick={send}
              >
                Send to {selectedCount}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {datasheetOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-[var(--surface)] shadow-xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <div>
                <h3 className="text-[15px] font-semibold text-ink">
                  Upload Datasheet &amp; Waterfall Enrich
                </h3>
                <p className="text-[12px] text-ink-muted">
                  Upload a CSV or Excel sheet with missing emails/phones and enrich rows on-demand ({waterfallCreditCost} credit{waterfallCreditCost === 1 ? "" : "s"} per verified match).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDatasheetOpen(false)}
                className="rounded-lg p-1.5 text-ink-muted hover:bg-[var(--input-bg)]"
              >
                <HiXMark className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto p-5">
              <SpreadsheetImporter
                onClose={() => setDatasheetOpen(false)}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
