import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    // Next.js needs 'unsafe-inline' for its bootstrap/style injection, and
    // 'unsafe-eval' only in dev for React Refresh.
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${
        process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"
      } https://js.stripe.com https://connect.facebook.net https://www.googletagmanager.com`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://api.stripe.com https://www.facebook.com https://connect.facebook.net https://graph.facebook.com https://www.googletagmanager.com https://www.google-analytics.com",
      // 'self' + blob: needed for lead report PDF preview iframes / embeds
      // facebook.com needed for Meta Pixel / Ads Library embeds
      "frame-src 'self' blob: https://js.stripe.com https://hooks.stripe.com https://www.googletagmanager.com https://www.facebook.com https://connect.facebook.net",
      "child-src 'self' blob:",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self' https://www.facebook.com",
      "object-src 'self' blob:",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

// Must resolve to the same value at build time and at runtime, or the client
// and server deployment IDs never match. Railway sets this in both phases.
const deploymentId =
  process.env.NEXT_DEPLOYMENT_ID?.trim() ||
  process.env.VERCEL_GIT_COMMIT_SHA?.trim().slice(0, 32) ||
  process.env.RAILWAY_GIT_COMMIT_SHA?.trim().slice(0, 32) ||
  undefined;

const nextConfig: NextConfig = {
  // "standalone" is Railway/Docker only — Vercel manages its own output bundling
  // output: "standalone",
  poweredByHeader: false,
  // pdfkit reads Helvetica.afm via fs from its package data dir. Bundling it
  // rewrites __dirname to /ROOT/... and preview/download fail with ENOENT.
  serverExternalPackages: ["pdfkit", "fontkit"],
  // Without this, a tab holding assets from an older build navigates against the
  // new server and fails instead of reloading.
  deploymentId,
  async redirects() {
    return [
      { source: "/email", destination: "/inbox?tab=inbox", permanent: true },
      // Old WordPress-era URLs that still have real backlinks (Ahrefs export, 12 Nov 2026):
      // send them to the closest current page instead of a 404.
      { source: "/ideas-to-improve-your-hvac-marketing-strategy", destination: "/blog/hvac-marketing-agency", permanent: true },
      { source: "/the-best-facebook-ads-for-contractors", destination: "/blog/facebook-ads-for-contractors", permanent: true },
      { source: "/tightening-up-your-electrician-marketing-efforts-strategy", destination: "/blog/electrical-contractor-leads", permanent: true },
      { source: "/ways-to-improve-your-plumbing-marketing-strategy", destination: "/blog/plumbing-contractor-leads", permanent: true },
      { source: "/service-packages", destination: "/pricing", permanent: true },
      // 20 Nov 2026 keyword plan: hub moved to the page that targets "contractor email list".
      { source: "/email-lists", destination: "/contractor-email-list", permanent: true },
      // The Apollo comparison lives at the root; send the /alternatives path there.
      { source: "/alternatives/apollo-alternative", destination: "/apollo-alternative", permanent: true },
      // Homeowner-lead (wrong intent) guides retired; send any links to the list builder.
      { source: "/exclusive-contractor-leads", destination: "/contractor-list", permanent: true },
      { source: "/homeowner-leads", destination: "/contractor-list", permanent: true },
      { source: "/storm-damage-leads", destination: "/contractor-list", permanent: true },
      { source: "/new-construction-leads", destination: "/contractor-list", permanent: true },
      { source: "/commercial-contractor-leads", destination: "/contractor-list", permanent: true },
      { source: "/trades", destination: "/industries", permanent: true },
      { source: "/trades/:slug", destination: "/industries/:slug", permanent: true },
      {
        source: "/trades/:slug/:region",
        destination: "/industries/:slug/:region",
        permanent: true,
      },
      // 18 Help Docs 308 permanent redirects from /blog to /help
      { source: "/blog/welcome-to-contractor-leads", destination: "/help/welcome-to-contractor-leads", permanent: true },
      { source: "/blog/setup-hub-complete-walkthrough", destination: "/help/setup-hub-complete-walkthrough", permanent: true },
      { source: "/blog/workspace-settings-teams", destination: "/help/workspace-settings-teams", permanent: true },
      { source: "/blog/daily-agency-workflow", destination: "/help/daily-agency-workflow", permanent: true },
      { source: "/blog/troubleshooting-common-errors", destination: "/help/troubleshooting-common-errors", permanent: true },
      { source: "/blog/how-to-use-lead-finder", destination: "/help/how-to-use-lead-finder", permanent: true },
      { source: "/blog/reading-lead-scores-and-enrichment", destination: "/help/reading-lead-scores-and-enrichment", permanent: true },
      { source: "/blog/lead-map-and-exports", destination: "/help/lead-map-and-exports", permanent: true },
      { source: "/blog/hot-leads-saved-leads-pipeline", destination: "/help/hot-leads-saved-leads-pipeline", permanent: true },
      { source: "/blog/pipeline-playbook-closing-contractors", destination: "/help/pipeline-playbook-closing-contractors", permanent: true },
      { source: "/blog/email-smtp-inbox-sequences", destination: "/help/email-smtp-inbox-sequences", permanent: true },
      { source: "/blog/gmail-app-password-setup", destination: "/help/gmail-app-password-setup", permanent: true },
      { source: "/blog/plans-credits-billing", destination: "/help/plans-credits-billing", permanent: true },
      { source: "/blog/five-mistakes-that-waste-credits", destination: "/help/five-mistakes-that-waste-credits", permanent: true },
      { source: "/blog/api-mcp-sso-crm-webhooks", destination: "/help/api-mcp-sso-crm-webhooks", permanent: true },
      { source: "/blog/referral-cash-commission", destination: "/help/referral-cash-commission", permanent: true },
      { source: "/blog/ask-expert-vs-support", destination: "/help/ask-expert-vs-support", permanent: true },
      { source: "/blog/ask-expert-playbook", destination: "/help/ask-expert-playbook", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  // Keep Prisma engine files in the standalone trace for Railway/Docker/cPanel.
  // On Vercel, Next.js file tracing picks up Prisma automatically — including
  // it explicitly bloats every function bundle and causes deployment timeouts.
  ...(!process.env.VERCEL && {
    outputFileTracingIncludes: {
      "/**": [
        "./node_modules/.prisma/**/*",
        "./node_modules/@prisma/client/**/*",
        "./node_modules/pdfkit/js/data/**/*",
        "./prisma/**/*",
      ],
    },
  }),
};

export default nextConfig;
