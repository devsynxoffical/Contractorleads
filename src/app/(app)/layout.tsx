import { AppShell } from "@/components/layout/app-shell";
import { getSessionUser } from "@/lib/auth";
import { userSeesLegacyTools, userSeesOutreach } from "@/lib/outreach-visibility";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const outreachEnabled = await userSeesOutreach(user);
  const legacyToolsEnabled = await userSeesLegacyTools(user, outreachEnabled);

  return <AppShell user={{ ...user, outreachEnabled, legacyToolsEnabled }}>{children}</AppShell>;
}
