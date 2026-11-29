import { LandingPageView, landingMetadata } from "@/components/marketing/landing-page";

export const metadata = landingMetadata("contractor-email-finder");

export default function Page() {
  return <LandingPageView slug="contractor-email-finder" aeo />;
}
