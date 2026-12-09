import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/auth-page";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Start Free: Verified Contractor Leads for Agencies",
  description:
    "Create your Contractor Leads account. Free trial credits, no card required. Find AI-scored home-service contractor prospects in minutes.",
  path: "/register",
  // Sign-up form with query-string variants: keep it out of the index (SEO fix plan, 9 Dec 2026).
  noIndex: true,
});

export default function RegisterPage() {
  return <AuthPage initialMode="register" />;
}
