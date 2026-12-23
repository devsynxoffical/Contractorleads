"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, type ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { IconType } from "react-icons";
import {
  HiOutlineArrowRight,
  HiOutlineBolt,
  HiOutlineSparkles,
  HiOutlineChatBubbleLeftRight,
  HiOutlineChartBar,
  HiOutlineUserGroup,
  HiOutlineMegaphone,
  HiOutlineDocumentText,
  HiOutlineBell,
  HiOutlineGlobeAlt,
  HiOutlineCpuChip,
  HiOutlineShieldCheck,
  HiOutlineClock,
  HiOutlineChevronDown,
  HiOutlineCheck,
  HiOutlineQueueList,
  HiOutlinePuzzlePiece,
  HiOutlineEyeSlash,
  HiOutlineDocumentMagnifyingGlass,
  HiOutlineBanknotes,
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";
import { FaLinkedinIn, FaSlack } from "react-icons/fa6";
import {
  SiGooglemaps,
  SiGoogleearth,
  SiGoogleanalytics,
  SiGmail,
  SiYelp,
  SiMeta,
  SiAnthropic,
  SiHubspot,
  SiInstagram,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";
import { LOGO_GRADIENT } from "@/components/layout/page-header";
import { cn } from "@/lib/utils";
import { MARKETING_FAQ } from "@/lib/seo";
import { SPEAKABLE_CLASS } from "@/components/seo/json-ld";
import { KeyFacts } from "./keyword-page-parts";
import { LatestGuides, type LatestGuide } from "./latest-guides";
import {
  CloudDecor,
  SoftBlob,
  SparklesDecor,
} from "./marketing-decor";
import {
  Reveal,
  TiltCard,
  InfiniteMarquee,
  StaggerReveal,
  StaggerItem,
  SpotlightCursor,
} from "./marketing-ui";
import {
  MarketingScrollProgress,
  MarketingStickyCta,
  MarketingNavLinks,
  FinalCtaActions,
  usePrefersReducedMotion,
} from "./marketing-motion";
import { FooterLivePurchases } from "./footer-live-purchases";
import { MarketingSiteFooter } from "./marketing-site-footer";
import { FloatingContactButtons } from "./floating-contact-buttons";
import { MarketingMobileNav } from "./marketing-mobile-nav";
import { MarketingHeroSyntra } from "./marketing-hero-syntra";
import { MarketingComparison } from "./marketing-comparison";
import { MarketingInteractiveDemo } from "./marketing-interactive-demo";
import { MarketingAutomationShowcase } from "./marketing-automation-showcase";
import { StickyPlatformScroll } from "./marketing-sticky-platform";
import {
  INTEGRATION_BRANDS,
  BrandLogoChip,
} from "./brand-logos";
import { MarketingTrialModals } from "./marketing-trial-modal";
import { MarketingEmailOptIn } from "./marketing-email-optin";
import { MarketingVisitTracker } from "./marketing-visit-tracker";
import { MarketingPricingSection } from "./marketing-pricing-section";
import type { MarketingPlanCard } from "./marketing-plans-data";
import { MarketingAuthActions } from "./marketing-auth-actions";
import { setMarketingLenis } from "./marketing-scroll";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const FEATURES = [
  {
    icon: RiOpenaiFill,
    title: "AI Lead Scoring",
    copy: "Hot / Warm / Nurture tiers with opportunity scores and a recommended outreach angle on every business.",
    color: "#000000",
    bg: "#f4f4f5",
  },
  {
    icon: SiGooglemaps,
    title: "Lead Finder",
    copy: "Live Google Places search across five Tier‑1 markets, filterable down to a single ZIP and radius.",
    color: "#4285F4",
    bg: "#e8f0fe",
  },
  {
    icon: SiGoogleearth,
    title: "World Map HUD",
    copy: "See pipeline density by country and metro at a glance, not buried in a spreadsheet.",
    color: "#34A853",
    bg: "#e6f4ea",
  },
  {
    icon: SiAnthropic,
    title: "AI Assistant",
    copy: "Ask Contractor Leads for hooks, offers, funnels, and cold outreach in multi-turn chats with saved chat history.",
    color: "#D4A27F",
    bg: "#faf4ef",
  },
  {
    icon: FaLinkedinIn,
    title: "Owner Enrichment",
    copy: "Real decision-maker names pulled from the business's own site, not guessed.",
    color: "#0A66C2",
    bg: "#e8f1fb",
  },
  {
    icon: SiMeta,
    title: "Meta Ads Intel",
    copy: "Check the Facebook Ads Library before you pitch, so you know if they're already spending.",
    color: "#0866FF",
    bg: "#e7f0ff",
  },
  {
    icon: SiGmail,
    title: "Outreach Studio",
    copy: "Generate cold email, cold SMS, follow-up, and full sales scripts per lead in one click.",
    color: "#EA4335",
    bg: "#fce8e6",
  },
  {
    icon: SiGoogleanalytics,
    title: "Opportunity Scores",
    copy: "Website, PPC, SEO, and marketing upside scored 0 to 100 on every lead.",
    color: "#E37400",
    bg: "#fef0e0",
  },
  {
    icon: FaSlack,
    title: "Live Activity",
    copy: "Watch search results and AI replies stream in as they happen, not after a loading spinner.",
    color: "#4A154B",
    bg: "#f4eaf5",
  },
  {
    icon: SiHubspot,
    title: "Business Context",
    copy: "The AI already knows your company, ICP, and goal from onboarding, so you're never re-explaining your business.",
    color: "#FF7A59",
    bg: "#fff0eb",
  },
  {
    icon: SiInstagram,
    title: "LinkedIn-first ranking",
    copy: "Businesses with a verified LinkedIn profile and active social presence rank first, with the rest of the list filled out below: full volume, strongest contacts on top.",
    color: "#E4405F",
    bg: "#fce8ee",
  },
  {
    icon: SiYelp,
    title: "Verified Sources",
    copy: "Google, Yelp, and live site data, never a phone number invented to fill a field.",
    color: "#FF1A1A",
    bg: "#ffe8e8",
  },
];

const PAINS = [
  {
    icon: HiOutlineDocumentMagnifyingGlass,
    title: "Buying fake leads",
    body: "Purchased lists go stale before the first dial: disconnected numbers, closed businesses, and duplicate entries that waste a rep's whole morning.",
  },
  {
    icon: HiOutlineChartBar,
    title: "Low conversion",
    body: "Cold outreach without context reads like spam. No owner name, no angle, no proof you looked at their business first.",
  },
  {
    icon: HiOutlineQueueList,
    title: "Manual follow-up",
    body: "The fortune is in the follow-up, and it's also the first thing that falls apart when a rep is juggling forty open threads in a spreadsheet.",
  },
  {
    icon: HiOutlineClock,
    title: "Slow response",
    body: "A lead that goes 24 hours without a reply is a lead that's already talking to a competitor.",
  },
  {
    icon: HiOutlinePuzzlePiece,
    title: "Disconnected tools",
    body: "Spreadsheet for the list, separate tool for scoring, separate inbox for outreach, separate doc for notes. Nothing talks to anything else.",
  },
  {
    icon: HiOutlineEyeSlash,
    title: "Blind ad spend",
    body: "Pitching a contractor on Facebook ads without checking if they're already running them (and how well) is how you lose the meeting in the first thirty seconds.",
  },
];

const FAQS = MARKETING_FAQ;

const PARTNER_LOGOS = [
  "image.png",
  "image copy.png",
  "image copy 3.png",
  "image copy 5.png",
  "image copy 6.png",
  "image copy 7.png",
  "image copy 9.png",
  "image copy 10.png",
  "image copy 11.png",
  "image copy 12.png",
].map((name) => `/logos/${encodeURIComponent(name)}`);

function ScrollNav() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#07040f]/90 text-white backdrop-blur-xl"
      initial={false}
      animate={
        shown
          ? { y: 0, opacity: 1, pointerEvents: "auto" as const }
          : { y: "-100%", opacity: 0, pointerEvents: "none" as const }
      }
      transition={{ type: "spring", stiffness: 420, damping: 36 }}
    >
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={shown ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
          transition={{ duration: 0.35 }}
          className="min-w-0"
        >
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <Image src="/logo.png" alt="" width={36} height={36} className="shrink-0 rounded-full" priority />
            <span className="truncate font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight text-white max-[360px]:hidden">
              Contractor <span className="gradient-text">Leads</span>
            </span>
          </Link>
        </motion.div>
        <MarketingNavLinks tone="dark" className="hidden md:flex" />
        <div className="flex items-center gap-2">
          <MarketingAuthActions variant="dark" />
          <MarketingMobileNav />
        </div>
      </div>
    </motion.header>
  );
}

/** Pages people search for most; linked from the homepage per the SEO page plan. */
const MOST_SEARCHED: Array<{ href: string; label: string }> = [
  { href: "/industries/roofing", label: "Find roofing leads" },
  { href: "/industries/hvac", label: "Find HVAC leads" },
  { href: "/industries/plumbing", label: "Find plumbing leads" },
  { href: "/industries/solar", label: "Find solar leads" },
  { href: "/businesses-without-websites", label: "Businesses without websites" },
  { href: "/contractor-list", label: "Contractor list and directory" },
  { href: "/local-business-email-list", label: "Local business email list" },
  { href: "/locations", label: "Contractor leads by state and city" },
  { href: "/locations/texas/houston", label: "Contractors in Houston" },
  { href: "/locations/california/los-angeles", label: "Contractors in Los Angeles" },
  { href: "/locations/illinois/chicago", label: "Contractors in Chicago" },
  { href: "/locations/new-york/new-york-city", label: "Contractors in New York City" },
  { href: "/blog/contractor-leads-by-city", label: "Contractor leads by city guide" },
  { href: "/countries", label: "Contractor leads by country" },
  { href: "/industries/general-contractors/ohio", label: "General contractors in Ohio" },
  { href: "/industries/general-contractors/kansas", label: "General contractors in Kansas" },
  { href: "/industries/cleaning-services/minnesota", label: "Cleaning companies in Minnesota" },
  { href: "/contractor-email-list", label: "Contractor email lists" },
  { href: "/email-lists/roofing", label: "Roofing contractor email list" },
  { href: "/email-lists/hvac", label: "HVAC contractor email list" },
  { href: "/email-lists/plumbing", label: "Plumbing contractor email list" },
  { href: "/email-lists/electrical", label: "Electrical contractor email list" },
  { href: "/contractor-email-finder", label: "Contractor email finder" },
  { href: "/tools", label: "Free cold email tools" },
  { href: "/apollo-alternative", label: "Apollo alternative" },
  { href: "/contractor-lead-generation-software", label: "Lead generation software" },
  { href: "/google-maps-scraper", label: "Google Maps scraper" },
  { href: "/blog/best-contractor-lead-generation-companies", label: "Best contractor lead generation companies" },
  { href: "/blog/how-much-do-contractor-leads-cost", label: "Contractor lead costs" },
  { href: "/pricing", label: "Pricing and free leads" },
];

/** Product facts only; client results are added once real case studies are published. */
const PROOF_FACTS: Array<{ value: string; label: string }> = [
  { value: "18", label: "home-service trades covered" },
  { value: "50", label: "US states, plus Canada, UK, Australia and NZ" },
  { value: "0-100", label: "AI scores for website, SEO, ads and marketing" },
  { value: "10", label: "free leads to start, no credit card" },
];

function HomeQuickAnswer() {
  return (
    <section aria-labelledby="agency-lead-generation" className="relative bg-[#ffffff] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="agency-lead-generation"
              className="font-[family-name:var(--font-display)] text-[28px] font-semibold tracking-tight text-slate-900 sm:text-[34px]"
            >
              How do marketing agencies find local business clients?
            </h2>
            <p className={`${SPEAKABLE_CLASS} mt-4 text-[16px] leading-relaxed text-slate-700`}>
              Most agencies scrape Google Maps, buy old lists or prospect by hand. Contractor Leads does
              all three in one place: search any trade in any city, see who has no website or weak
              reviews, get verified contact details and export or save to your pipeline.
            </p>
            <KeyFacts className="mt-3" />
            <p className="mt-4 text-[14px] leading-relaxed text-slate-500">
              Start with a{" "}
              <Link href="/contractor-list" className="font-semibold text-fuchsia-700 hover:underline">
                free contractor list
              </Link>
              , a{" "}
              <Link href="/contractor-email-list" className="font-semibold text-fuchsia-700 hover:underline">
                contractor email list
              </Link>
              , a list of{" "}
              <Link href="/businesses-without-websites" className="font-semibold text-fuchsia-700 hover:underline">
                businesses without websites
              </Link>{" "}
              or a list of{" "}
              <Link href="/industries/hvac" className="font-semibold text-fuchsia-700 hover:underline">
                HVAC companies
              </Link>
              . Every plan is on the{" "}
              <Link href="/pricing" className="font-semibold text-fuchsia-700 hover:underline">
                pricing page
              </Link>
              .
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {PROOF_FACTS.map((f) => (
                <div key={f.label} className="rounded-2xl border border-violet-100 bg-violet-50/60 p-4">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-[family-name:var(--font-display)] text-[26px] font-semibold text-slate-900">
                      {f.value}
                    </span>
                    <span className="mt-1 block text-[12.5px] leading-snug text-slate-600">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <nav aria-labelledby="most-searched" className="lg:col-span-5">
            <h2 id="most-searched" className="text-[13px] font-bold uppercase tracking-[0.16em] text-fuchsia-700">
              Most searched
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {MOST_SEARCHED.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="flex h-full items-center rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13.5px] font-semibold text-slate-800 transition hover:border-fuchsia-300 hover:text-fuchsia-700"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section
      className="relative overflow-hidden bg-[#05040c] py-9 sm:py-11"
      aria-label="Partner brands"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#04050c] to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0a0514] to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal variant="fade">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45 sm:text-[12px]">
            Trusted by agencies selling into every trade
          </p>
        </Reveal>
      </div>

      <div className="relative mt-6 sm:mt-8">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#05040c] via-[#05040c]/90 to-transparent sm:w-32"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#05040c] via-[#05040c]/90 to-transparent sm:w-32"
          aria-hidden
        />
        <InfiniteMarquee speed={58} gap={40} className="py-2">
          {PARTNER_LOGOS.map((src) => (
            <div
              key={src}
              className="group flex shrink-0 items-center justify-center px-1 transition duration-300 hover:scale-[1.04]"
            >
              <Image
                src={src}
                alt=""
                width={360}
                height={108}
                className="h-[76px] w-auto max-w-[min(300px,50vw)] rounded-md object-contain opacity-90 transition duration-300 group-hover:opacity-100 sm:h-[90px] sm:max-w-[340px] md:h-[104px] md:max-w-[360px]"
              />
            </div>
          ))}
        </InfiniteMarquee>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section id="problem" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 bg-[#07040f]" />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.42]"
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/marketing/moon-walk.webp"
          alt=""
          width={800}
          height={598}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#07040f]/40 via-[#07040f]/55 to-[#07040f]/92" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
            The problem
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,3rem)] font-semibold tracking-tight text-white">
            Contractor growth dies in the handoff
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/65">
            Contractors lose jobs between the first call and the follow-up. That gap is your pitch.
            Contractor Leads shows you which businesses have the gap, so your first message lands on a
            real problem.
          </p>
        </Reveal>

        <div className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAINS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 0.05} className="h-full">
                <TiltCard intensity={7} className="h-full">
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group relative flex h-full min-h-[15.5rem] flex-col overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.07] p-6 backdrop-blur-md"
                  >
                    <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-fuchsia-500/20 blur-3xl transition group-hover:bg-fuchsia-400/30" />
                    <div className="relative flex items-center gap-3">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-white/20 to-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/85">
                        Failure {i + 1}
                      </span>
                    </div>
                    <h3 className="relative mt-5 font-[family-name:var(--font-display)] text-[22px] font-semibold leading-snug text-white">
                      {p.title}
                    </h3>
                    <p className="relative mt-2 flex-1 text-[14px] leading-relaxed text-white/65">
                      {p.body}
                    </p>
                  </motion.div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <Link
            href="#features"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-fuchsia-300 transition hover:gap-3 hover:text-white"
          >
            See how Contractor Leads fixes this
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function FeatureLogo({
  icon: Icon,
  color,
  bg,
  index,
  reduced,
}: {
  icon: IconType | ComponentType<{ className?: string }>;
  color: string;
  bg: string;
  index: number;
  reduced: boolean;
}) {
  const pattern = index % 4;
  const idle =
    reduced
      ? undefined
      : pattern === 0
        ? { y: [0, -4, 0], rotate: [0, -4, 0, 4, 0] }
        : pattern === 1
          ? { scale: [1, 1.08, 1], rotate: [0, 6, 0] }
          : pattern === 2
            ? { y: [0, -3, 0], scale: [1, 1.05, 1] }
            : { rotate: [0, 8, -6, 0] };

  return (
    <span className="relative inline-flex">
      {!reduced && (
        <motion.span
          className="absolute inset-0 rounded-xl"
          style={{ background: color, opacity: 0.18 }}
          animate={{ scale: [1, 1.35, 1], opacity: [0.2, 0.05, 0.2] }}
          transition={{
            duration: 2.8 + (index % 3) * 0.35,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.12,
          }}
          aria-hidden
        />
      )}
      <motion.span
        className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl ring-1 ring-black/[0.04] shadow-[0_6px_16px_rgba(15,23,42,0.06)]"
        style={{ background: bg, color }}
        animate={idle}
        transition={
          reduced
            ? undefined
            : {
                duration: 3.2 + (index % 4) * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.15,
              }
        }
        whileHover={
          reduced
            ? undefined
            : {
                scale: 1.14,
                rotate: pattern % 2 === 0 ? 8 : -8,
                y: -2,
                boxShadow: `0 12px 28px ${color}33`,
              }
        }
        whileTap={reduced ? undefined : { scale: 0.96 }}
      >
        <motion.span
          className="inline-flex"
          whileHover={
            reduced
              ? undefined
              : {
                  rotate: [0, -12, 12, 0],
                  transition: { duration: 0.55 },
                }
          }
        >
          <Icon className="h-[22px] w-[22px]" />
        </motion.span>
      </motion.span>
    </span>
  );
}

function FeaturesGrid() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="features" className="relative overflow-hidden bg-[#ffffff] py-24 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 35% at 10% 20%, rgba(253,242,248,0.85), transparent 60%), radial-gradient(ellipse 35% 30% at 92% 15%, rgba(245,243,255,0.9), transparent 55%)",
        }}
        aria-hidden
      />
      <CloudDecor side="both" className="opacity-50" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-fuchsia-600">
            Features
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4.2vw,3.25rem)] font-semibold tracking-tight text-slate-900">
            Twelve instruments. One desk.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
            Every tool a lead-gen desk needs, none of them bolted on.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEATURES.map((f, i) => {
            return (
              <Reveal key={f.title} delay={(i % 4) * 0.04}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="group relative h-full overflow-hidden rounded-[22px] border border-slate-200/90 bg-[#ffffff] p-5 shadow-[0_4px_20px_rgba(15,23,42,0.03)] transition-shadow hover:border-fuchsia-200/80 hover:shadow-[0_16px_40px_rgba(217,70,239,0.12)]"
                >
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: f.color }}
                    aria-hidden
                  />
                  <FeatureLogo
                    icon={f.icon}
                    color={f.color}
                    bg={f.bg}
                    index={i}
                    reduced={reduced}
                  />
                  <h3 className="relative mt-4 text-[15px] font-semibold text-slate-900">
                    {f.title}
                  </h3>
                  <p className="relative mt-1.5 text-[13px] leading-relaxed text-slate-500">
                    {f.copy}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section
      id="integrations"
      className="relative overflow-hidden border-y border-slate-100 bg-[#ffffff] py-16"
    >
      <Reveal className="mb-8 text-center">
        <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-fuchsia-600">
          Integrations
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.5rem,3vw,2.25rem)] font-semibold text-slate-900">
          Plugged into the stack you already trust
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-slate-500">
          Contractor Leads doesn&apos;t ask you to abandon your CRM, your inbox, or your ad accounts. It feeds them.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-relaxed text-slate-500">
          Push saved leads and status changes straight into GoHighLevel, Zapier, Make, HubSpot, or a custom endpoint the moment they happen. Send nurture sequences from your own Gmail, Outlook, or SMTP mailbox so replies land in an inbox you already check. Connect your Meta ad account context to see contractor ad activity without leaving the lead profile.
        </p>
      </Reveal>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <InfiniteMarquee speed={42} reverse>
          {INTEGRATION_BRANDS.map((brand) => (
            <BrandLogoChip key={brand.name} brand={brand} />
          ))}
        </InfiniteMarquee>
      </motion.div>
      <p className="mx-auto mt-6 max-w-xl px-5 text-center text-[11px] leading-relaxed text-slate-400 sm:px-8">
        Integrations represent our technology stack and supported connections; availability varies by plan.
      </p>
    </section>
  );
}

function AiSection() {
  const prompts = [
    "Write a cold email for roofing owners",
    "What’s my Facebook ad hook?",
    "Prioritize Hot vs Warm this week",
  ];
  const replies = [
    "Lead with the ZIPs they’re sleeping on, promise booked estimates in 14 days, and CTA with a 15‑min fit call.",
    "Hook: “Your competitors are already in Ads Library. Here’s the angle they’re missing.” Keep creative local and proof-heavy.",
    "Call Hot first (score 85+ with owner + LinkedIn). Warm gets a nurture sequence; skip Nurture until next refresh.",
  ];
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#ffffff] py-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 45% 40% at 85% 20%, rgba(253,242,248,0.8), transparent 55%), radial-gradient(ellipse 40% 35% at 10% 80%, rgba(245,243,255,0.75), transparent 50%)",
        }}
        aria-hidden
      />
      <CloudDecor side="right" className="opacity-45" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[28px] opacity-35 blur-2xl"
                style={{ background: LOGO_GRADIENT }}
                aria-hidden
              />
              <div className="relative overflow-hidden rounded-[20px] border border-white/15 bg-[#12081f] shadow-[0_30px_80px_rgba(80,40,120,0.35)]">
                <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#1a102c] px-3.5 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 truncate text-[12px] font-medium text-white/45">
                    Ask Contractor Leads · AI Assistant
                  </span>
                  <span className="ml-auto rounded-full border border-fuchsia-400/30 bg-fuchsia-500/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-fuchsia-200">
                    Live
                  </span>
                </div>

                <div className="grid min-h-[360px] gap-3 p-4 sm:grid-cols-[0.85fr_1.15fr] sm:p-5">
                  <div className="space-y-2">
                    {["Scripts", "Cold email", "Ad hooks", "Prioritize"].map(
                      (item, i) => (
                        <motion.button
                          key={item}
                          type="button"
                          onClick={() => setActive(i % prompts.length)}
                          className="flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[12px] font-medium transition"
                          animate={{
                            borderColor:
                              active === i % prompts.length
                                ? "rgba(232,121,249,0.55)"
                                : "rgba(255,255,255,0.1)",
                            backgroundColor:
                              active === i % prompts.length
                                ? "rgba(232,121,249,0.12)"
                                : "rgba(26,16,44,1)",
                            color:
                              active === i % prompts.length
                                ? "rgb(253,244,255)"
                                : "rgba(255,255,255,0.75)",
                          }}
                        >
                          <HiOutlineSparkles className="h-3.5 w-3.5 shrink-0 text-fuchsia-300" />
                          {item}
                        </motion.button>
                      ),
                    )}
                  </div>

                  <div className="flex flex-col rounded-2xl border border-white/10 bg-[#1a102c] p-3">
                    <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold text-fuchsia-200">
                      <HiOutlineSparkles className="h-4 w-4" />
                      Streaming reply
                    </div>
                    <div className="mb-2 ml-auto max-w-[92%] rounded-2xl rounded-br-md px-3 py-2 text-[12px] text-white"
                      style={{ background: LOGO_GRADIENT }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`q-${active}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                        >
                          {prompts[active]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <div className="max-w-[95%] flex-1 rounded-2xl rounded-bl-md border border-white/10 bg-[#12081f] px-3 py-2.5 text-[12px] leading-relaxed text-white/75">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`a-${active}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                        >
                          {replies[active]}
                        </motion.span>
                      </AnimatePresence>
                      <motion.span
                        className="ml-1 inline-block h-3 w-1 translate-y-0.5 bg-fuchsia-400"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.85, repeat: Infinity }}
                      />
                    </div>
                    <motion.div
                      className="mt-3 h-9 rounded-xl border border-white/10 bg-[#12081f] px-3 text-[11px] leading-9 text-white/35"
                      animate={{ opacity: [0.45, 1, 0.45] }}
                      transition={{ duration: 2.2, repeat: Infinity }}
                    >
                      Ask about markets, ads, or outreach…
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-fuchsia-600">
              AI Assistant
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-tight text-slate-900">
              Your growth expert on call
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
              Ask Contractor Leads isn&apos;t a generic chatbot bolted onto the sidebar. It&apos;s a senior-level growth marketer that already knows your business.
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-slate-500">
              The moment you finish onboarding, the assistant knows your company, your ideal customer, your service areas, and your goal, so you never waste a message re-explaining your business. Ask for a cold email, a funnel structure, a stronger CTA, or a straight answer on why your last campaign underperformed. Every answer streams in, gets a one-click copy button, and can be saved straight to your Scripts library for reuse.
            </p>
            <Link
              href="/register"
              className="mt-5 inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[13px] font-semibold text-white"
              style={{ background: LOGO_GRADIENT }}
            >
              Ask a question free <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
            <div className="mt-6 flex flex-wrap gap-2">
              {prompts.map((p, i) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition ${
                    active === i
                      ? "border-transparent text-white"
                      : "border-slate-200 bg-[#ffffff] text-slate-600 hover:border-fuchsia-200"
                  }`}
                  style={active === i ? { background: LOGO_GRADIENT } : undefined}
                >
                  {p}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Pricing({ plans }: { plans: MarketingPlanCard[] }) {
  return (
    <section
      id="pricing"
      className="relative overflow-x-clip overflow-y-visible bg-[#f6f7f9] py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl overflow-visible px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Pricing
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,3rem)] font-semibold tracking-tight text-slate-900">
            Plans that scale with your closed deals
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-500">
            Start free with 10 leads on Starter. Upgrade when your team is booking
            calls and signing retainers, not before.
          </p>
        </Reveal>
        <MarketingPricingSection plans={plans} />
      </div>
    </section>
  );
}

function AffiliateSection() {
  return (
    <section
      id="affiliates"
      className="relative overflow-hidden border-y border-violet-100/80 bg-[#faf8fb] py-24 sm:py-28"
    >
      <SoftBlob color="violet" className="left-0 top-1/2 -translate-y-1/2 h-72 w-72 opacity-50" />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-200 bg-fuchsia-50/80 px-3.5 py-1 text-xs font-semibold text-fuchsia-700">
                <HiOutlineSparkles className="h-3.5 w-3.5" />
                <span>Partner &amp; Affiliate Program</span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-tight text-slate-900">
                Earn 30% recurring cash commission for life
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
                Recommend Contractor Leads to marketing agencies, coaching groups, or contractors. Earn a direct 30% cash commission on every deal and continuous monthly renewal.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 rounded-2xl border border-violet-100 bg-white p-3.5 transition hover:border-fuchsia-200">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <HiOutlineCurrencyDollar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      30% Lifetime Recurring Rate
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-500">
                      Earn on initial signups and every monthly subscription renewal for the active lifetime of the customer.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-violet-100 bg-white p-3.5 transition hover:border-fuchsia-200">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <HiOutlineClock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      30-Day Cookie Window
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-500">
                      Attribution cookies persist for 30 days. When prospects convert later, you get credited automatically.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-violet-100 bg-white p-3.5 transition hover:border-fuchsia-200">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <HiOutlineBanknotes className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      $500 Minimum Payout Threshold
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-500">
                      Request electronic cash payouts to PayPal, Direct Bank Wire / ACH, or Wise once you reach $500.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-[14px] font-semibold text-white shadow-md shadow-fuchsia-500/20"
                  style={{ background: LOGO_GRADIENT }}
                >
                  Join Affiliate Program Free
                  <HiOutlineArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/affiliates"
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-[14px] font-semibold text-slate-700 transition hover:border-fuchsia-300 hover:text-fuchsia-700"
                >
                  View Calculator &amp; Terms →
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-violet-100 bg-gradient-to-br from-fuchsia-50/50 via-purple-50/30 to-white p-6 shadow-xl sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Estimated Earnings Preview
                    </span>
                    <p className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                      30 Customers on Growth Plan ($49/mo)
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    30% Commission
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                  <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
                    <p className="text-[12px] font-medium text-slate-500">
                      Monthly Recurring Passive Income
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      $441.00
                      <span className="text-xs font-normal text-slate-400">/mo</span>
                    </p>
                  </div>
                  <div className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50/60 p-4 shadow-sm">
                    <p className="text-[12px] font-medium text-fuchsia-800">
                      Annual Passive Earnings
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-fuchsia-700 sm:text-3xl">
                      $5,292.00
                      <span className="text-xs font-normal text-fuchsia-600">/yr</span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">Unique Referral Link Included:</span>
                    <span className="font-mono text-fuchsia-600 font-bold">contractorleads.us/ref/you</span>
                  </div>
                  <p className="mt-2 text-[12px] text-slate-500">
                    Full partner dashboard included: track clicks, sign-ups, deal conversions, lifetime sales, and payout requests in real time.
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href="/affiliates"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3.5 text-center text-[13px] font-semibold text-white transition hover:bg-fuchsia-700"
                  >
                    Open Interactive Earnings Calculator
                    <HiOutlineArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState("");
  const filtered = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <section id="faq" className="relative overflow-hidden bg-[#ffffff] py-24">
      <SoftBlob color="violet" className="right-0 top-0 h-48 w-48" />
      <div className="relative z-10 mx-auto max-w-2xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-fuchsia-600">
            FAQ
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,2.75rem)] font-semibold tracking-tight text-slate-900">
            Answers, not fluff
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="mt-8">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full rounded-2xl border border-violet-100 bg-[#f8f5ff] px-4 py-3 text-[14px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
          />
        </Reveal>
        <StaggerReveal className="mt-6 space-y-2" stagger={0.06}>
          {filtered.map((f, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem key={f.q}>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#ffffff] shadow-sm transition-shadow hover:shadow-md">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`home-faq-${i}`}
                >
                  <span className="text-[14px] font-semibold text-slate-900">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                    <HiOutlineChevronDown className="h-4 w-4 text-slate-400" />
                  </motion.span>
                </button>
                {/* Every answer stays in the HTML (collapsed with CSS) so search engines can
                    read it; the FAQ structured data on this page must match visible content. */}
                <div
                  id={`home-faq-${i}`}
                  role="region"
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-[14px] leading-relaxed text-slate-500">
                      {f.a}
                    </p>
                  </div>
                </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #ec4899 0%, #d946ef 40%, #7c3aed 100%)",
        }}
      />
      <CloudDecor className="opacity-30 mix-blend-soft-light" />
      <SparklesDecor className="text-white/70" />
      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,4.5vw,3rem)] font-semibold tracking-tight text-white">
            Ready to feel the need for leads?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] text-white/80">
            Start with 10 free leads on Starter. No card required. Ship your first qualified batch today.
          </p>
          <FinalCtaActions />
          <motion.div
            className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[12px] text-white/75"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1">
              <HiOutlineShieldCheck className="h-3.5 w-3.5" /> Business Email Verified
            </span>
            <span className="inline-flex items-center gap-1">
              <HiOutlineBolt className="h-3.5 w-3.5" /> Fast Onboarding
            </span>
            <span className="inline-flex items-center gap-1">
              <HiOutlineCheck className="h-3.5 w-3.5" /> Cancel Anytime
            </span>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

function StickyCta() {
  return <MarketingStickyCta />;
}

export function MarketingPage({
  plans,
  latestGuides = [],
}: {
  plans: MarketingPlanCard[];
  latestGuides?: LatestGuide[];
}) {
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      lerp: 0.075,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
      anchors: {
        offset: 0,
        duration: 1.05,
      },
    });
    setMarketingLenis(lenis);
    let raf = 0;
    function frame(t: number) {
      lenis.raf(t);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      setMarketingLenis(null);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="marketing-site relative min-h-screen bg-[#ffffff] text-slate-900">
      <MarketingScrollProgress />
      <SpotlightCursor />
      <MarketingVisitTracker />
      <ScrollNav />
      <MarketingHeroSyntra />
      <SocialProof />
      <HomeQuickAnswer />
      <MarketingInteractiveDemo />
      <FeaturesGrid />
      <MarketingComparison />
      <ProblemSection />
      <StickyPlatformScroll />
      <MarketingAutomationShowcase />
      <Integrations />
      <AiSection />
      <Pricing plans={plans} />
      <AffiliateSection />
      <Faq />
      <LatestGuides posts={latestGuides} />
      <FinalCta />
      <MarketingEmailOptIn />
      <FooterLivePurchases floating />
      <MarketingSiteFooter />
      <FloatingContactButtons />
      <StickyCta />
      <MarketingTrialModals />
    </div>
  );
}
