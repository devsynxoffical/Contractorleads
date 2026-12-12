"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  NavigationProgress,
  startNavigationProgress,
} from "@/components/layout/navigation-progress";
import type { IconType } from "react-icons";
import {
  HiOutlineAcademicCap,
  HiOutlineArrowRightOnRectangle,
  HiOutlineArrowTrendingDown,
  HiOutlineArrowUpTray,
  HiOutlineBookOpen,
  HiOutlineBookmark,
  HiOutlineChatBubbleLeftRight,
  HiOutlineChevronDoubleLeft,
  HiOutlineCog6Tooth,
  HiOutlineCreditCard,
  HiOutlineCpuChip,
  HiOutlineDevicePhoneMobile,
  HiOutlineFire,
  HiOutlineHome,
  HiOutlineInbox,
  HiOutlineMagnifyingGlass,
  HiOutlineMap,
  HiOutlineSquares2X2,
  HiOutlineStar,
  HiOutlineUserGroup,
  HiOutlineUserPlus,
  HiOutlineViewColumns,
  HiOutlineWrenchScrewdriver,
  HiOutlineXMark,
  HiOutlineLockClosed,
  HiOutlineShieldCheck,
  HiOutlineEnvelope,
  HiOutlinePaperAirplane,
} from "react-icons/hi2";
import { FaFacebook } from "react-icons/fa";
import { cn, formatCredits } from "@/lib/utils";
import type { SessionUser } from "@/lib/session-user";
import { TopHeader } from "@/components/layout/top-header";
import { SupportChatWidget } from "@/components/ai/support-chat-widget";
import { WorkspaceSettingsMenu } from "@/components/layout/workspace-settings-menu";
import { userHasPlanFeature } from "@/lib/plan-access";
import { ADMIN_STAFF_ROLES } from "@/lib/roles";
import { ProductTourWalkthrough } from "@/components/onboarding/product-tour-walkthrough";
import {
  CREDITS_CHANGED_EVENT,
  fetchCreditsRemaining,
  notifyCreditsChanged,
  type CreditsChangedDetail,
} from "@/lib/client/credits-sync";
import { openUpgradePlanModal } from "@/lib/client/upgrade-plan";
import { UpgradePlanModalHost } from "@/components/billing/upgrade-plan-modal";
import type { PlanFeatures } from "@/lib/plans";
import { LEGACY_NAV_HREFS, OUTREACH_NAV_HREFS } from "@/lib/outreach-nav";

type NavItem = {
  href: string;
  label: string;
  icon: IconType;
  badge?: boolean;
  /** Show item even when locked; click opens upgrade modal */
  feature?: keyof PlanFeatures;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

function buildSections(user: SessionUser): NavSection[] {
  const sections: NavSection[] = [
    {
      title: "Main",
      items: [
        { href: "/dashboard", label: "Dashboard", icon: HiOutlineHome },
        { href: "/leads/search", label: "Lead Finder", icon: HiOutlineMagnifyingGlass },
        { href: "/leads/bulk-finder", label: "Bulk Email Finder", icon: HiOutlineEnvelope, badge: true },
        { href: "/segments", label: "Lead Segments", icon: HiOutlineBookmark, badge: true },
        { href: "/leads", label: "All Leads", icon: HiOutlineSquares2X2 },
        { href: "/leads/saved", label: "Saved Leads", icon: HiOutlineStar },
        { href: "/leads?tier=hot", label: "Hot Leads", icon: HiOutlineFire, badge: true },
        { href: "/leads/pipeline", label: "Pipeline CRM", icon: HiOutlineViewColumns },
        { href: "/leads/map", label: "Lead Map", icon: HiOutlineMap },
      ],
    },
    {
      title: "AI Assistant",
      items: [
        {
          href: "/email-accounts",
          label: "Email Accounts & Warmup",
          icon: HiOutlineEnvelope,
          badge: true,
        },
        {
          href: "/campaigns",
          label: "Outreach Campaigns",
          icon: HiOutlinePaperAirplane,
        },
        {
          href: "/email-verifier",
          label: "Email Verifier",
          icon: HiOutlineShieldCheck,
        },
        {
          href: "/inbox",
          label: "Email & Sequences",
          icon: HiOutlineInbox,
        },
        {
          href: "/ask-expert",
          label: "Ask Contractor Leads",
          icon: HiOutlineChatBubbleLeftRight,
        },
        { href: "/scripts", label: "My Scripts", icon: HiOutlineBookOpen },
        {
          href: "/academy",
          label: "Academy",
          icon: HiOutlineAcademicCap,
        },
      ],
    },
    {
      title: "Setup",
      items: [
        { href: "/setup", label: "Setup hub", icon: HiOutlineWrenchScrewdriver },
        { href: "/facebook", label: "Facebook", icon: FaFacebook },
        { href: "/inbox?tab=setup", label: "Email setup", icon: HiOutlineInbox },
        { href: "/sms", label: "SMS", icon: HiOutlineDevicePhoneMobile },
      ],
    },
    {
      title: "Platform",
      items: [
        { href: "/analytics", label: "Analytics", icon: HiOutlineArrowTrendingDown },

        {
          href: "/team",
          label: "Users & teams",
          icon: HiOutlineUserGroup,
          feature: "teams",
        },
        {
          href: "/reports",
          label: "Client Reports",
          icon: HiOutlineArrowUpTray,
          feature: "reports",
        },
      ],
    },
    {
      title: "Account",
      items: [
        { href: "/referrals", label: "Referrals", icon: HiOutlineUserPlus },
        { href: "/billing", label: "Plans & Billing", icon: HiOutlineCreditCard },
      ],
    },
  ];

  // Retired outreach tools show only for accounts that already use them.
  const showOutreach = user.outreachEnabled !== false;
  const showLegacy = user.legacyToolsEnabled !== false;
  const filtered = sections
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) =>
          (showOutreach || !OUTREACH_NAV_HREFS.has(item.href)) &&
          (showLegacy || !LEGACY_NAV_HREFS.has(item.href)),
      ),
    }))
    .filter((section) => section.items.length > 0);

  if (
    user.role !== "SUPER_ADMIN" &&
    user.role !== "OWNER" &&
    !user.realAdminId
  )
    return filtered;
  return [
    {
      title: "Admin",
      items: [
        {
          href: "/admin",
          label: "Super Admin",
          icon: HiOutlineCog6Tooth,
        },
      ],
    },
    ...filtered,
  ];
}

const LEAD_SECTION_ROUTES = new Set([
  "search",
  "hot",
  "saved",
  "pipeline",
  "map",
  "bulk-finder",
  "industries",
]);

function isLeadDetailPath(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  return (
    parts.length === 2 &&
    parts[0] === "leads" &&
    !LEAD_SECTION_ROUTES.has(parts[1])
  );
}

function isActive(
  pathname: string,
  href: string,
  from?: string | null,
  tab?: string | null,
  tier?: string | null,
) {
  if (href === "/leads?tier=hot") {
    if (isLeadDetailPath(pathname)) return from === "hot";
    return pathname === "/leads" && tier === "hot";
  }
  // The inbox appears twice: the workspace (AI Assistant) and its mailbox setup tab (Setup).
  // Light up only one of them.
  if (href === "/inbox?tab=setup") return pathname === "/inbox" && tab === "setup";
  if (href === "/inbox") return pathname === "/inbox" && tab !== "setup";
  if (isLeadDetailPath(pathname)) {
    if (href === "/dashboard") return from === "dashboard";
    if (href === "/leads/saved") return from === "saved";
    if (href === "/leads/map") return from === "map";
    if (href === "/leads/pipeline") return from === "pipeline";
    if (href === "/leads/search") return from === "search";
    if (href === "/home" || href === "/digest") return from === "digest";
    if (href === "/leads") return from === "all" || !from;
    return false;
  }

  if (href === "/leads") return pathname === "/leads" && tier !== "hot";
  if (href === "/home") return pathname === "/home";
  if (href === "/dashboard") return pathname === "/dashboard";
  if (href === "/ask-expert") return pathname === "/ask-expert";
  if (href === "/setup") {
    return pathname === "/setup" || pathname.startsWith("/setup/");
  }
  if (href === "/academy") {
    return pathname === "/academy" || pathname.startsWith("/academy/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarNav({
  user,
  onNavigate,
  showClose,
  onClose,
  onCollapse,
  hud = false,
}: {
  user: SessionUser;
  onNavigate?: () => void;
  showClose?: boolean;
  onClose?: () => void;
  onCollapse?: () => void;
  hud?: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const from = searchParams.get("from");
  const tab = searchParams.get("tab");
  const tier = searchParams.get("tier");
  const router = useRouter();

  async function handleLogout() {
    startNavigationProgress();
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-border/80 px-5">
        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl outline-none transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-brand-500/40"
          title="Back to Contractor Leads homepage"
        >
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-[var(--shadow-soft)] ring-1",
              hud
                ? "bg-brand-500/10 ring-brand-500/30"
                : "bg-gradient-to-br from-brand-50 to-white ring-border/80",
            )}
          >
            <Image
              src="/logo.png"
              alt="Contractor Leads"
              width={26}
              height={26}
              className="object-contain"
              priority
            />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block truncate font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight text-ink">
              Contractor Leads
            </span>
            <span className="block truncate text-[10px] font-medium text-ink-faint">
              contractorleads.us
            </span>
          </div>
        </Link>
        {onCollapse && (
          <button
            type="button"
            onClick={onCollapse}
            className="hidden shrink-0 rounded-lg p-1.5 text-ink-faint transition hover:bg-brand-50 hover:text-ink lg:inline-flex"
            aria-label="Hide side menu"
            title="Hide side menu"
          >
            <HiOutlineChevronDoubleLeft className="h-4 w-4" />
          </button>
        )}
        {showClose && (
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg p-1.5 text-ink-faint hover:bg-brand-50 hover:text-ink"
            aria-label="Close menu"
          >
            <HiOutlineXMark className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="scrollbar-thin flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {buildSections(user).map((section) => (
          <div key={section.title}>
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              {section.title}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(pathname, item.href, from, tab, tier);
                const Icon = item.icon;
                const locked =
                  Boolean(item.feature) &&
                  !userHasPlanFeature(user, item.feature!);
                if (locked) {
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => {
                        openUpgradePlanModal(item.feature!);
                        onNavigate?.();
                      }}
                      className="group flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-medium text-ink-faint transition-all duration-200 hover:bg-brand-50 hover:text-ink-muted"
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0 text-ink-faint" />
                      <span className="flex-1 truncate">{item.label}</span>
                      <HiOutlineLockClosed className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    </button>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "group flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-all duration-200",
                      active
                        ? "saas-nav-active"
                        : "text-ink-muted hover:bg-brand-50 hover:text-ink"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-[18px] w-[18px] shrink-0",
                        active
                          ? "text-brand-600"
                          : "text-ink-faint group-hover:text-ink-muted"
                      )}
                    />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#a855f7] shadow-[0_0_6px_#a855f7]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-border/80 p-3">
        <WorkspaceSettingsMenu
          user={user}
          variant="sidebar"
          onNavigate={onNavigate}
          className="mb-2"
        />
        <div
          className={cn(
            "hud-credits-card relative flex items-center justify-between gap-3 overflow-hidden rounded-xl px-3 py-2.5 ring-1",
            hud
              ? "bg-brand-500/10 ring-brand-500/25"
              : "bg-gradient-to-br from-[#fcf2f8] via-white to-[#f3eef8] ring-brand-100/80",
          )}
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              Credits
            </p>
            <p
              className={cn(
                "font-[family-name:var(--font-display)] text-xl font-semibold leading-tight tabular-nums tracking-tight",
                hud ? "text-brand-500" : "text-brand-700",
              )}
            >
              {formatCredits(user.creditsRemaining)}
            </p>
          </div>
          <Link
            href="/billing"
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white",
            )}
            style={{ background: "var(--logo-gradient)" }}
          >
            Upgrade
          </Link>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium text-ink-muted transition hover:bg-brand-50 hover:text-ink"
        >
          <HiOutlineArrowRightOnRectangle className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </div>
  );
}

const SIDEBAR_KEY = "leadflow-sidebar-collapsed";

export function AppShell({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [creditsRemaining, setCreditsRemaining] = useState(
    user.creditsRemaining,
  );
  const creditsRef = useRef(creditsRemaining);
  creditsRef.current = creditsRemaining;
  const [tourDone, setTourDone] = useState(
    Boolean(user.productTourCompleted),
  );
  const [forceTour, setForceTour] = useState(false);

  useEffect(() => {
    setCreditsRemaining(user.creditsRemaining);
  }, [user.creditsRemaining]);

  useEffect(() => {
    function onCreditsChanged(event: Event) {
      const detail = (event as CustomEvent<CreditsChangedDetail>).detail;
      if (typeof detail?.creditsRemaining === "number") {
        setCreditsRemaining(detail.creditsRemaining);
      }
      // Keep server-rendered shell/session fields in sync after charges.
      router.refresh();
    }
    window.addEventListener(CREDITS_CHANGED_EVENT, onCreditsChanged);
    return () => {
      window.removeEventListener(CREDITS_CHANGED_EVENT, onCreditsChanged);
    };
  }, [router]);

  // Admin (or Stripe) can change the balance while this tab stays open; the
  // App Router layout often keeps the old session props until a hard refresh.
  useEffect(() => {
    let cancelled = false;
    async function syncFromServer() {
      const next = await fetchCreditsRemaining();
      if (cancelled || next == null) return;
      if (creditsRef.current === next) return;
      setCreditsRemaining(next);
      notifyCreditsChanged(next);
    }
    void syncFromServer();
    function onFocus() {
      void syncFromServer();
    }
    function onVisibility() {
      if (document.visibilityState === "visible") void syncFromServer();
    }
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    const interval = window.setInterval(syncFromServer, 30_000);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    function onReplay() {
      setForceTour(true);
      setTourDone(false);
    }
    window.addEventListener("leadflow:replay-product-tour", onReplay);
    return () => {
      window.removeEventListener("leadflow:replay-product-tour", onReplay);
    };
  }, []);

  const shellUser = { ...user, creditsRemaining };

  const showProductTour =
    (forceTour || !tourDone) &&
    !user.impersonating &&
    !(ADMIN_STAFF_ROLES as readonly string[]).includes(user.role);

  useEffect(() => {
    const stored = localStorage.getItem(SIDEBAR_KEY);
    if (stored === "1") setSidebarCollapsed(true);
  }, []);

  function toggleSidebar() {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(SIDEBAR_KEY, next ? "1" : "0");
      return next;
    });
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const hudMode = true;

  return (
    <div
      className={cn(
        "flex h-[100dvh] overflow-hidden bg-transparent print:h-auto print:overflow-visible",
        hudMode && "app-shell--hud",
      )}
      data-outreach={user.outreachEnabled === false ? "off" : undefined}
      data-legacy={user.legacyToolsEnabled === false ? "off" : undefined}
    >
      <Suspense fallback={null}>
        <NavigationProgress />
      </Suspense>
      {user.impersonating && (
        <div className="fixed inset-x-0 top-0 z-[60] flex items-center justify-center gap-3 bg-[#1a1224] px-4 py-2 text-[12px] text-white">
          <span className="min-w-0 truncate">
            Logged in as{" "}
            <strong>{user.companyName || user.name || user.email}</strong>
            <span className="hidden text-white/60 sm:inline"> · {user.email}</span>
          </span>
          <button
            type="button"
            className="shrink-0 rounded-lg bg-white px-3 py-1 font-semibold text-[#1a1224] transition hover:bg-white/85"
            onClick={async () => {
              const res = await fetch("/api/admin/impersonate/exit", { method: "POST" }).catch(() => null);
              const data = res ? await res.json().catch(() => ({})) : {};
              window.location.href = data.redirectTo || "/admin/customers";
            }}
          >
            ← Back to admin
          </button>
        </div>
      )}
      <aside
        className={cn(
          "hud-shell-aside hidden h-full shrink-0 flex-col border-r border-border bg-[var(--sidebar)] shadow-[var(--shadow-soft)] backdrop-blur-xl transition-[width,opacity,transform] duration-300 ease-out lg:flex",
          sidebarCollapsed
            ? "w-0 overflow-hidden border-r-0 opacity-0 shadow-none"
            : "w-[268px] opacity-100",
          user.impersonating ? "pt-10" : "",
        )}
        aria-hidden={sidebarCollapsed}
      >
        <div className="flex h-full w-[268px] flex-col">
          <Suspense fallback={null}>
            <SidebarNav user={shellUser} onCollapse={toggleSidebar} hud={hudMode} />
          </Suspense>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className={cn(
              "absolute inset-0 animate-fade-in backdrop-blur-[2px]",
              hudMode ? "bg-[var(--canvas)]/70" : "bg-[#0f0c14]/40",
            )}
            onClick={() => setMobileOpen(false)}
          />
          <aside
            className={cn(
              "hud-shell-aside animate-slide-left relative flex h-full w-[min(288px,86vw)] flex-col border-r shadow-2xl",
              hudMode
                ? "border-border bg-[var(--sidebar)]"
                : "border-border bg-[var(--sidebar)]",
            )}
          >
            <Suspense fallback={null}>
              <SidebarNav
                user={shellUser}
                showClose
                onClose={() => setMobileOpen(false)}
                onNavigate={() => setMobileOpen(false)}
                hud={hudMode}
              />
            </Suspense>
          </aside>
        </div>
      )}

      <div
        className={cn(
          "hud-viewport-bg flex min-h-0 min-w-0 flex-1 flex-col",
          user.impersonating ? "pt-10" : "",
        )}
      >
        <TopHeader
          user={shellUser}
          onMenuClick={() => setMobileOpen((v) => !v)}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={toggleSidebar}
          hud={hudMode}
        />
        <main className="hud-shell-main scrollbar-thin relative z-0 flex min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto print:overflow-visible">
          <div className="page-enter flex-1 pb-20 sm:pb-16">{children}</div>
          {/* Footer scrolls with the page instead of pinning and stealing viewport height */}
          <footer className="hud-shell-footer mt-6 shrink-0 border-t border-border bg-[var(--sidebar)] px-4 py-3 text-center text-[12px] text-ink-muted print:hidden sm:px-6">
            <p>Copyright © {new Date().getFullYear()} Contractor Leads. All rights reserved.</p>
            <p>Vaishali Media Productions LLC</p>
          </footer>
        </main>
      </div>

      <SupportChatWidget user={shellUser} />
      <UpgradePlanModalHost currentPlan={user.plan} />
      <ProductTourWalkthrough
        outreach={user.outreachEnabled !== false}
        legacy={user.legacyToolsEnabled !== false}
        open={showProductTour}
        onCompleted={() => {
          setTourDone(true);
          setForceTour(false);
        }}
      />
    </div>
  );
}
