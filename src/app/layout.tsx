import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ThemeScript } from "@/components/theme/theme-script";
import { SEO, seoBaseUrl } from "@/lib/seo";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/components/seo/json-ld";
import "./globals.css";
import { MetaPixelTracker } from "@/components/pixel/meta-pixel-tracker";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { ANALYTICS_EXCLUDED_SECTIONS } from "@/lib/private-sections";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(seoBaseUrl()),
  title: {
    default: SEO.defaultTitle,
    template: SEO.titleTemplate,
  },
  description: SEO.defaultDescription,
  keywords: [...SEO.keywords],
  applicationName: SEO.siteName,
  authors: [{ name: SEO.siteName, url: seoBaseUrl() }],
  creator: SEO.siteName,
  publisher: SEO.siteName,
  category: "business software",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: SEO.locale,
    url: seoBaseUrl(),
    siteName: SEO.siteName,
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: [
      {
        url: `${seoBaseUrl()}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Contractor Leads - AI-Powered Contractor Prospecting & Outreach",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SEO.twitterHandle,
    creator: SEO.twitterHandle,
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: [`${seoBaseUrl()}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: [
      "dZYfxmRoYeQR6PX6wCHtNz_sZ1HsDUMjXBUeh8UmQBY",
      "TyqXl7_dlFkiT-2tH8-iodrv1XIdFCXk349h199738Y",
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover" as const,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0820" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-PCXWCRLQ";
  const metaPixelId =
    process.env.NEXT_PUBLIC_META_PIXEL_ID ||
    "1652137686625875";

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${outfit.variable} h-full`}
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `,
          }}
        />
        {/* Google Analytics 4 (the GTM container has no tags, so GA4 is loaded directly).
            Enhanced measurement records client-side navigations as page views. */}
        <Script
          id="ga4-loader"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <Script
          id="ga4-config"
          strategy="afterInteractive"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                // Do not measure the logged-in app or admin (see private-sections.ts).
                var excluded = ${JSON.stringify(ANALYTICS_EXCLUDED_SECTIONS)};
                var key = 'ga-disable-${GA_MEASUREMENT_ID}';
                function update(url){
                  var path = location.pathname;
                  try { if (url != null) path = new URL(String(url), location.href).pathname; } catch (e) {}
                  window[key] = excluded.indexOf(path.split('/')[1] || '') !== -1;
                }
                update();
                ['pushState','replaceState'].forEach(function(m){
                  var orig = history[m];
                  history[m] = function(state, title, url){ update(url); return orig.apply(this, arguments); };
                });
                window.addEventListener('popstate', function(){ update(); });
              })();
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
              // Funnel step between page view and sign_up: clicks on any sign-up link.
              document.addEventListener('click', function(e){
                var a = e.target && e.target.closest ? e.target.closest('a[href^="/register"]') : null;
                if (a) gtag('event', 'cta_click', { cta_text: (a.innerText || a.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 40), page_path: location.pathname });
              }, true);
              // Contact clicks (WhatsApp, email, phone). Not sent in the app or admin: ga-disable above blocks them.
              document.addEventListener('click', function(e){
                var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
                if (!a) return;
                var href = (a.getAttribute('href') || '').toLowerCase();
                var name = /^https?:\\/\\/(wa\\.me\\/|api\\.whatsapp\\.com\\/)/.test(href) ? 'whatsapp_click'
                  : href.indexOf('mailto:') === 0 ? 'email_click'
                  : href.indexOf('tel:') === 0 ? 'phone_click' : null;
                if (name) gtag('event', name, { page_path: location.pathname });
              }, true);
            `,
          }}
        />
        <ThemeScript />
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${metaPixelId}');
            `,
          }}
        />
      </head>
      <body
        className="min-h-full font-sans antialiased"
        suppressHydrationWarning
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            title="Google Tag Manager"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Sitewide entity schema (same @id everywhere, so repeats on a page merge). */}
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <ThemeProvider initialTheme="light">{children}</ThemeProvider>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
          />
        </noscript>
        <MetaPixelTracker />
      </body>
    </html>
  );
}
