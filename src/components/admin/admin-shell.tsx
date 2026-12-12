"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { IconType } from "react-icons";
import {
  NavigationProgress,
  startNavigationProgress,
} from "@/components/layout/navigation-progress";
import {
  HiOutlineArrowLeft,
  HiOutlineBanknotes,
  HiOutlineClipboardDocumentList,
  HiOutlineDocumentArrowDown,
  HiOutlineDocumentDuplicate,
  HiOutlineHeart,
  HiOutlineHome,
  HiOutlineKey,
  HiOutlineMagnifyingGlass,
  HiOutlineSquares2X2,
  HiOutlineStar,
  HiOutlineUserGroup,
  HiOutlineUserPlus,
  HiOutlineUsers,
  HiOutlineGlobeAlt,
  HiOutlineEnvelope,
  HiOutlineDevicePhoneMobile,
  HiOutlineWrenchScrewdriver,
  HiOutlineCreditCard,
  HiOutlineChatBubbleLeftRight,
  HiOutlineSparkles,
  HiOutlineIdentification,
} from "react-icons/hi2";
import { cn } from "@/lib/utils";
import type { SessionUser } from "@/lib/session-user";
import { CanImpersonateProvider } from "@/components/admin/login-as-button";
import { OWNER_ROLE, SUPER_ADMIN_ROLE } from "@/lib/roles";
import {
  firstAllowedAdminPath,
  permissionForPath,
  type AdminPermissionKey,
} from "@/lib/admin-permissions";
import { ThemeToggle } from "@/components/theme/theme-toggle";

type NavItem = {
  href: string;
  label: string;
  icon: IconType;
  permission: AdminPermissionKey | "staff";
};

type NavSection = {
  title: string;
  items: NavItem[];
};

const NAV_SECTIONS: NavSection[] = [
  {
    title: "Control",
    items: [
      { href: "/admin", label: "Business Overview", icon: HiOutlineHome, permission: "overview" },
      {
        href: "/admin/platform",
        label: "Platform Control",
        icon: HiOutlineWrenchScrewdriver,
        permission: "platform",
      },
    ],
  },
  {
    title: "Growth",
    items: [
      { href: "/admin/customers", label: "Customers", icon: HiOutlineUsers, permission: "customers" },
      { href: "/admin/site-leads", label: "Site Leads", icon: HiOutlineGlobeAlt, permission: "customers" },
      { href: "/admin/plans", label: "Plans & Entitlements", icon: HiOutlineCreditCard, permission: "plans" },
      { href: "/admin/revenue", label: "Revenue & Subscriptions", icon: HiOutlineBanknotes, permission: "revenue" },
      { href: "/admin/coupons", label: "Coupons", icon: HiOutlineCreditCard, permission: "revenue" },
      { href: "/admin/referrals", label: "Referrals & Affiliates", icon: HiOutlineUserPlus, permission: "referrals" },
    ],
  },
  {
    title: "Lead ops",
    items: [
      { href: "/admin/leads", label: "All Leads", icon: HiOutlineSquares2X2, permission: "leads" },
      { href: "/admin/data-quality", label: "Data Quality", icon: HiOutlineHeart, permission: "leads" },
      { href: "/admin/bulk-contacts", label: "Bulk Contact Finder", icon: HiOutlineIdentification, permission: "scrape" },
      { href: "/admin/saved-leads", label: "Saved Leads", icon: HiOutlineStar, permission: "saved_leads" },
      { href: "/admin/searches", label: "All Searches", icon: HiOutlineClipboardDocumentList, permission: "searches" },
      { href: "/admin/scrape", label: "Scrape Leads", icon: HiOutlineMagnifyingGlass, permission: "scrape" },
      { href: "/admin/copy-leads", label: "Copy Leads", icon: HiOutlineDocumentDuplicate, permission: "copy_leads" },
    ],
  },
  {
    title: "Communications",
    items: [
      {
        href: "/admin/communications",
        label: "Email dashboard",
        icon: HiOutlineChatBubbleLeftRight,
        permission: "communications",
      },
      {
        href: "/admin/sms",
        label: "SMS dashboard",
        icon: HiOutlineDevicePhoneMobile,
        permission: "communications",
      },
      {
        href: "/admin/smtp",
        label: "Hostinger SMTP Pool",
        icon: HiOutlineEnvelope,
        permission: "system",
      },
      { href: "/admin/email-preview", label: "Email Templates", icon: HiOutlineEnvelope, permission: "system" },
      { href: "/admin/ai", label: "AI Training", icon: HiOutlineSparkles, permission: "system" },
      {
        href: "/admin/exports",
        label: "Exports Log",
        icon: HiOutlineDocumentArrowDown,
        permission: "exports",
      },
    ],
  },
  {
    title: "System",
    items: [
      { href: "/admin/activity", label: "Activity Monitor", icon: HiOutlineClipboardDocumentList, permission: "activity" },
      { href: "/admin/health", label: "Feature Health Audit", icon: HiOutlineHeart, permission: "health" },
      { href: "/admin/system", label: "System & API Keys", icon: HiOutlineKey, permission: "system" },
      { href: "/admin/team", label: "Team & Roles", icon: HiOutlineUserGroup, permission: "staff" },
    ],
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function canAccess(
  user: SessionUser,
  permission: AdminPermissionKey | "staff"
) {
  if (user.role === SUPER_ADMIN_ROLE || user.role === OWNER_ROLE) return true;
  if (permission === "staff") return false;
  return (user.permissions ?? []).includes(permission);
}

function AdminRouteGuard({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const permissions = (user.permissions ?? []) as AdminPermissionKey[];
  const isSuper =
    user.role === SUPER_ADMIN_ROLE || user.role === OWNER_ROLE;

  useEffect(() => {
    const needed = permissionForPath(pathname);
    if (!needed) return;
    if (needed === "staff") {
      if (!isSuper) {
        router.replace(firstAllowedAdminPath(permissions));
      }
      return;
    }
    if (!isSuper && !permissions.includes(needed)) {
      router.replace(firstAllowedAdminPath(permissions));
    }
  }, [pathname, permissions, isSuper, router]);

  return <>{children}</>;
}

export function AdminShell({
  user,
  children,
}: {
  user: SessionUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const visibleSections = NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => canAccess(user, item.permission)),
  })).filter((section) => section.items.length > 0);
  const flatNav = visibleSections.flatMap((s) => s.items);

  const roleLabel =
    user.role === OWNER_ROLE
      ? "Owner"
      : user.role === SUPER_ADMIN_ROLE
        ? "Super Admin"
        : user.role === "MANAGER"
          ? "Manager"
          : user.role === "SUB_ADMIN"
            ? "Sub Admin"
            : "Admin";

  return (
    <div className="admin-shell--hud app-shell--hud flex h-[100dvh] overflow-hidden">
      <Suspense fallback={null}>
        <NavigationProgress />
      </Suspense>

      <aside className="hud-shell-aside hidden h-full w-[268px] shrink-0 flex-col lg:flex">
        <div className="shrink-0 border-b border-brand-500/15 px-5 py-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-500">
                {roleLabel}
              </p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-ink">
                Control Panel
              </p>
              <p className="mt-0.5 truncate text-[12px] text-ink-muted">
                {user.email}
              </p>
            </div>
            <ThemeToggle compact />
          </div>
        </div>
        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto p-3">
          {visibleSections.map((section) => (
            <div key={section.title}>
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                {section.title}
              </p>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const active = isActive(pathname, item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition",
                        active
                          ? "saas-nav-active bg-brand-500/12 text-brand-500 shadow-[0_0_20px_var(--brand-glow)]"
                          : "text-ink-muted hover:bg-brand-50 hover:text-ink"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="shrink-0 space-y-1 border-t border-brand-500/15 p-3">
          {(user.role === SUPER_ADMIN_ROLE || user.role === OWNER_ROLE) && (
            <a
              href="/home"
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[13px] font-medium text-ink-muted transition hover:bg-brand-50 hover:text-ink"
            >
              <HiOutlineArrowLeft className="h-4 w-4" />
              Back to app
            </a>
          )}
          <button
            type="button"
            onClick={async () => {
              startNavigationProgress();
              await fetch("/api/admin/auth/logout", { method: "POST" });
              router.push("/admin/login");
              router.refresh();
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-[13px] font-medium text-ink-muted transition hover:bg-brand-50 hover:text-ink"
          >
            Sign out of admin
          </button>
        </div>
      </aside>

      <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="hud-viewport-bg pointer-events-none absolute inset-0" />

        <header className="hud-shell-header relative z-[1] flex shrink-0 items-center gap-3 px-4 py-3 lg:hidden">
          <HiOutlineClipboardDocumentList className="h-5 w-5 text-brand-500" />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-ink">{roleLabel}</p>
            <p className="truncate text-[11px] text-ink-muted">{user.email}</p>
          </div>
          {(user.role === SUPER_ADMIN_ROLE || user.role === OWNER_ROLE) && (
            <a
              href="/home"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold text-brand-500 hover:bg-brand-50"
            >
              <HiOutlineArrowLeft className="h-3.5 w-3.5" />
              App
            </a>
          )}
          <ThemeToggle compact />
          <button
            type="button"
            onClick={async () => {
              startNavigationProgress();
              await fetch("/api/admin/auth/logout", { method: "POST" });
              router.push("/admin/login");
              router.refresh();
            }}
            className="rounded-lg px-2 py-1.5 text-[11px] font-semibold text-ink-muted hover:bg-brand-50 hover:text-ink"
          >
            Sign out
          </button>
        </header>

        <div className="scrollbar-thin relative z-[1] flex shrink-0 gap-2 overflow-x-auto border-b border-brand-500/10 bg-[var(--surface)] px-3 py-2 lg:hidden">
          {flatNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold",
                isActive(pathname, item.href)
                  ? "bg-brand-500/15 text-brand-500"
                  : "bg-white/[0.04] text-ink-muted"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <main className="hud-shell-main scrollbar-thin relative z-[1] min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <CanImpersonateProvider value={user.role === SUPER_ADMIN_ROLE || user.role === OWNER_ROLE}>
            <AdminRouteGuard user={user}>{children}</AdminRouteGuard>
          </CanImpersonateProvider>
        </main>
      </div>
    </div>
  );
}

export function AdminStatCard({
  label,
  value,
  hint,
  compact,
}: {
  label: string;
  value: string | number;
  hint?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-[var(--surface)]",
        compact ? "px-3.5 py-3" : "px-4 py-3.5",
      )}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 font-semibold tabular-nums tracking-tight text-ink",
          compact ? "text-xl" : "text-2xl",
        )}
      >
        {value}
      </p>
      {hint ? (
        <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-[family-name:var(--font-display)] text-[1.65rem] font-semibold tracking-tight text-ink sm:text-2xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-muted">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}
