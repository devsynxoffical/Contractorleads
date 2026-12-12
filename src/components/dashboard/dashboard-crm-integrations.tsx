"use client";

import Link from "next/link";
import {
  HiOutlineArrowPath,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
  HiOutlineLink,
  HiOutlineEnvelope,
  HiOutlineArrowDownTray,
  HiOutlineSparkles,
  HiOutlineKey,
  HiOutlineWrenchScrewdriver,
  HiOutlineLockClosed,
} from "react-icons/hi2";
import { SiZapier } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { HudPanel } from "@/components/dashboard/hud-panel";
import { userHasPlanFeature } from "@/lib/plan-access";
import { openUpgradePlanModal } from "@/lib/client/upgrade-plan";
import type { PlanFeatures } from "@/lib/plans";

export type DashboardPipeline = {
  new: number;
  contacted: number;
  qualified: number;
  closed: number;
};

export type DashboardIntegrations = {
  crmWebhook: { connected: boolean; enabled: boolean; hasUrl: boolean };
  slack?: { connected: boolean; enabled: boolean; hasUrl: boolean };
  ghl?: { connected: boolean; enabled: boolean; hasUrl: boolean };
  emailAutomation: { smtpConfigured: boolean; sequenceEnabled: boolean };
  apiAccess?: {
    apiEnabled: boolean;
    mcpEnabled: boolean;
    ssoEnabled: boolean;
    hasKey: boolean;
  };
  facebook: { configured: boolean; connected?: boolean; customAudience: boolean };
  dataSources: { googlePlaces: boolean; yelp: boolean; linkedin: boolean };
  exports: { csv: boolean; excel: boolean; pdf: boolean };
  onboardingComplete: boolean;
};

function StatusDot({ ok, warn }: { ok?: boolean; warn?: boolean }) {
  return (
    <span
      className={cn(
        "inline-block h-2 w-2 shrink-0 rounded-full",
        ok && "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]",
        warn && !ok && "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.55)]",
        !ok && !warn && "bg-slate-500/70",
      )}
      aria-hidden
    />
  );
}

function IntegrationCard({
  href,
  title,
  body,
  status,
  statusLabel,
  icon: Icon,
  brand,
  lockedFeature,
}: {
  href: string;
  title: string;
  body: string;
  status: "ready" | "setup" | "partial" | "roadmap" | "locked";
  statusLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  brand?: string;
  lockedFeature?: keyof PlanFeatures;
}) {
  const className =
    "group flex h-full flex-col rounded-xl border border-brand-500/20 bg-[var(--panel-solid)] p-4 text-left transition hover:border-brand-500/45 hover:bg-brand-500/[0.06]";

  const inner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-500/25 bg-brand-500/10"
          style={brand ? { color: brand } : undefined}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
            status === "ready" &&
              "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200/80 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-400/30",
            status === "setup" &&
              "bg-amber-100 text-amber-900 ring-1 ring-amber-300/80 dark:bg-amber-500/20 dark:text-amber-200 dark:ring-amber-400/30",
            status === "partial" &&
              "bg-violet-100 text-violet-900 ring-1 ring-violet-200/80 dark:bg-violet-500/20 dark:text-violet-200 dark:ring-violet-400/30",
            status === "roadmap" &&
              "bg-slate-100 text-slate-600 ring-1 ring-slate-200 dark:bg-white/5 dark:text-ink-faint dark:ring-white/10",
            status === "locked" &&
              "bg-brand-500/10 text-brand-700 ring-1 ring-brand-500/25 dark:text-brand-300",
          )}
        >
          {status === "locked" ? (
            <HiOutlineLockClosed className="h-3 w-3" />
          ) : (
            <StatusDot
              ok={status === "ready"}
              warn={status === "setup" || status === "partial"}
            />
          )}
          {statusLabel}
        </span>
      </div>
      <p className="mt-3 font-[family-name:var(--font-jakarta)] text-[14px] font-semibold tracking-tight text-ink">
        {title}
      </p>
      <p className="mt-1 flex-1 font-[family-name:var(--font-jakarta)] text-[12px] leading-relaxed text-ink-muted">
        {body}
      </p>
      <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-brand-600 group-hover:text-brand-500 dark:text-brand-400 dark:group-hover:text-brand-300">
        {lockedFeature ? (
          <>
            Upgrade to unlock <HiOutlineLockClosed className="h-3.5 w-3.5" />
          </>
        ) : (
          <>
            Open <HiOutlineArrowRight className="h-3.5 w-3.5" />
          </>
        )}
      </span>
    </>
  );

  if (lockedFeature) {
    return (
      <button
        type="button"
        className={className}
        onClick={() => openUpgradePlanModal(lockedFeature)}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

export function DashboardCrmIntegrations({
  pipeline,
  integrations,
  plan,
  subscriptionStatus,
  role,
}: {
  pipeline?: DashboardPipeline | null;
  integrations?: DashboardIntegrations | null;
  plan?: string | null;
  subscriptionStatus?: string | null;
  role?: string;
}) {
  const accessUser = { plan, subscriptionStatus, role };
  const canApi = userHasPlanFeature(accessUser, "api");
  const canCrm = userHasPlanFeature(accessUser, "crm");

  const p = pipeline ?? { new: 0, contacted: 0, qualified: 0, closed: 0 };
  const total = p.new + p.contacted + p.qualified + p.closed;
  const stages = [
    { key: "new", label: "New", count: p.new, color: "#a855f7" },
    { key: "contacted", label: "Contacted", count: p.contacted, color: "#38bdf8" },
    { key: "qualified", label: "Qualified", count: p.qualified, color: "#34d399" },
    { key: "closed", label: "Closed", count: p.closed, color: "#f472b6" },
  ];

  const i = integrations;
  const webhookReady = Boolean(i?.crmWebhook.connected);
  const smtpReady = Boolean(i?.emailAutomation.smtpConfigured);
  const sequenceOn = Boolean(i?.emailAutomation.sequenceEnabled);

  return (
    <div className="space-y-5">
      <div className="outreach-only">
        <HudPanel
          title="Pipeline CRM"
          subtitle="New → Contacted → Qualified → Closed"
          actions={
            <Link href="/leads/pipeline" className="hud-btn-ghost text-[11px]">
              Open board
            </Link>
          }
        >
          <div className="grid gap-3 sm:grid-cols-4">
            {stages.map((s) => {
              const pct = total ? Math.round((s.count / total) * 100) : 0;
              return (
                <Link
                  key={s.key}
                  href="/leads/pipeline"
                  className="rounded-xl border border-brand-500/15 bg-[var(--input-bg)]/40 p-3 transition hover:border-brand-500/35"
                >
                  <p className="text-[11px] font-medium uppercase tracking-wide text-ink-faint">
                    {s.label}
                  </p>
                  <p className="mt-1 text-[22px] font-bold tabular-nums text-ink">{s.count}</p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-black/20">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${Math.max(pct, s.count ? 8 : 0)}%`, background: s.color }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </HudPanel>
      </div>

      <HudPanel
        title="Workspace setup"
        subtitle="Email · API · CRM — each has its own guided page"
        actions={
          <Link href="/setup" className="hud-btn-ghost text-[11px]">
            <HiOutlineWrenchScrewdriver className="h-3.5 w-3.5" />
            Open setup hub
          </Link>
        }
      >
        <div className="mb-3 flex flex-wrap gap-2">
          <Link href="/setup/email" className="hud-btn-primary">
            <HiOutlineEnvelope className="h-4 w-4" />
            Email & SMTP
          </Link>
          {canApi ? (
            <Link href="/setup/api" className="hud-btn-ghost">
              <HiOutlineKey className="h-4 w-4" />
              API · MCP · SSO
            </Link>
          ) : (
            <button
              type="button"
              className="hud-btn-ghost"
              onClick={() => openUpgradePlanModal("api")}
            >
              <HiOutlineLockClosed className="h-4 w-4" />
              API · MCP · SSO
            </button>
          )}
          {canCrm ? (
            <Link href="/setup/crm" className="hud-btn-ghost">
              <HiOutlineLink className="h-4 w-4" />
              CRM webhooks
            </Link>
          ) : (
            <button
              type="button"
              className="hud-btn-ghost"
              onClick={() => openUpgradePlanModal("crm")}
            >
              <HiOutlineLockClosed className="h-4 w-4" />
              CRM webhooks
            </button>
          )}
          <Link href="/settings" className="hud-btn-ghost">
            Business profile
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <IntegrationCard
            href="/setup/email"
            title="Email & SMTP"
            body="Multiple mailboxes, send from lead detail, Day 1–3 nurture sequences."
            status={
              smtpReady && sequenceOn
                ? "ready"
                : smtpReady
                  ? "partial"
                  : "setup"
            }
            statusLabel={
              smtpReady && sequenceOn
                ? "Active"
                : smtpReady
                  ? "SMTP only"
                  : "Setup SMTP"
            }
            icon={HiOutlineEnvelope}
          />
          <IntegrationCard
            href="/setup/api"
            title="API · MCP · SSO"
            body="Generate your live key and call public search endpoints from your stack."
            status={
              !canApi
                ? "locked"
                : i?.apiAccess?.hasKey
                  ? "ready"
                  : i?.apiAccess?.apiEnabled
                    ? "partial"
                    : "setup"
            }
            statusLabel={
              !canApi
                ? "Growth+"
                : i?.apiAccess?.hasKey
                  ? "Key live"
                  : i?.apiAccess?.apiEnabled
                    ? "Enabled"
                    : "Setup"
            }
            icon={HiOutlineKey}
            lockedFeature={canApi ? undefined : "api"}
          />
          <IntegrationCard
            href="/setup/crm"
            title="CRM webhooks"
            body="Push lead events to Zapier, Make, HubSpot, or a custom endpoint the moment status changes."
            status={
              !canCrm
                ? "locked"
                : webhookReady
                  ? "ready"
                  : i?.crmWebhook.hasUrl
                    ? "partial"
                    : "setup"
            }
            statusLabel={
              !canCrm
                ? "Growth+"
                : webhookReady
                  ? "Connected"
                  : i?.crmWebhook.hasUrl
                    ? "Paused"
                    : "Setup"
            }
            icon={HiOutlineLink}
            lockedFeature={canCrm ? undefined : "crm"}
          />
          <IntegrationCard
            href="/setup/crm"
            title="Slack CRM alerts"
            body="Send lead-saved and pipeline stage events into your Slack channel via incoming webhook."
            status={
              !canCrm
                ? "locked"
                : i?.slack?.connected
                  ? "ready"
                  : i?.slack?.hasUrl
                    ? "partial"
                    : "setup"
            }
            statusLabel={
              !canCrm
                ? "Growth+"
                : i?.slack?.connected
                  ? "Live"
                  : i?.slack?.hasUrl
                    ? "Paused"
                    : "Setup"
            }
            icon={HiOutlineLink}
            lockedFeature={canCrm ? undefined : "crm"}
          />
          <IntegrationCard
            href="/setup/crm"
            title="GoHighLevel (GHL)"
            body="Send Contractor Leads events to your GHL webhook/workflow endpoint in real time."
            status={
              !canCrm
                ? "locked"
                : i?.ghl?.connected
                  ? "ready"
                  : i?.ghl?.hasUrl
                    ? "partial"
                    : "setup"
            }
            statusLabel={
              !canCrm
                ? "Growth+"
                : i?.ghl?.connected
                  ? "Live"
                  : i?.ghl?.hasUrl
                    ? "Paused"
                    : "Setup"
            }
            icon={HiOutlineLink}
            lockedFeature={canCrm ? undefined : "crm"}
          />
          <IntegrationCard
            href="/facebook"
            title="Facebook sync"
            body="Connect your profile and review lead Meta ads + Stories placements in one place."
            status={
              i?.facebook?.connected
                ? "ready"
                : i?.facebook?.configured
                  ? "partial"
                  : "setup"
            }
            statusLabel={
              i?.facebook?.connected
                ? "Connected"
                : i?.facebook?.configured
                  ? "Platform ready"
                  : "Connect"
            }
            icon={FaFacebook}
            brand="#1877F2"
          />
          <IntegrationCard
            href="/leads"
            title="CSV & Excel export"
            body="Export verified lead fields only — blank LinkedIn/socials when unverified."
            status="ready"
            statusLabel="CSV · XLSX"
            icon={HiOutlineArrowDownTray}
          />
          <IntegrationCard
            href="/leads/search"
            title="Data sources"
            body={`Places ${i?.dataSources.googlePlaces ? "on" : "off"} · Yelp ${i?.dataSources.yelp ? "on" : "off"} · LinkedIn verify ${i?.dataSources.linkedin ? "on" : "off"}.`}
            status={
              i?.dataSources.googlePlaces
                ? i.dataSources.yelp || i.dataSources.linkedin
                  ? "ready"
                  : "partial"
                : "setup"
            }
            statusLabel={i?.dataSources.googlePlaces ? "Places live" : "Needs key"}
            icon={HiOutlineSparkles}
          />
          <IntegrationCard
            href="/setup/crm"
            title="Zapier · Make · HubSpot"
            body="Point any of these tools at your webhook URL — no native OAuth apps required."
            status={!canCrm ? "locked" : webhookReady ? "ready" : "setup"}
            statusLabel={!canCrm ? "Growth+" : webhookReady ? "Via webhook" : "Connect URL"}
            icon={SiZapier}
            brand="#FF4A00"
            lockedFeature={canCrm ? undefined : "crm"}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-[var(--surface)] px-4 py-3 text-[12px] text-ink-muted shadow-sm dark:border-brand-500/15 dark:bg-brand-500/[0.04]">
          {webhookReady ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
              <HiOutlineCheckCircle className="h-4 w-4" /> CRM webhook live
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800 dark:text-amber-200">
              <HiOutlineExclamationCircle className="h-4 w-4 shrink-0" />{" "}
              Connect CRM webhook to auto-push leads
            </span>
          )}
          <span className="text-ink-faint">·</span>
          <span className="inline-flex items-center gap-1.5 text-ink">
            <FaLinkedinIn className="h-3.5 w-3.5 text-[#0A66C2]" />
            LinkedIn: verified ≥95% or “Not Available”
          </span>
          <Link
            href="/setup"
            className="ml-auto inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-500 dark:text-brand-400 dark:hover:text-brand-300"
          >
            <HiOutlineArrowPath className="h-3.5 w-3.5" />
            Setup hub
          </Link>
        </div>
      </HudPanel>
    </div>
  );
}
