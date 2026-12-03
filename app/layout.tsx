import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Analytics from "@/app/components/v2/Analytics";
import RouteProgress from "@/app/components/v2/RouteProgress";
import JsonLd from "./components/v2/JsonLd";
import { SITE, IDS } from "@/lib/site";
import { organizationLd, websiteLd } from "@/lib/seo";

// The font files live in app/fonts, so the build does not download anything from Google.
// They are Google's own subsets: Latin, plus Latin Extended, which is limited to its
// unicode-range so browsers fetch it only on pages that use those characters.
// globals.css joins each pair into the one variable the styles use and adds the size-matched
// Arial stand-in shown while a font loads. Options must stay literals.
const space = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-space-latin",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: false,
});

const spaceExt = localFont({
  src: "./fonts/space-grotesk-latin-ext.woff2",
  variable: "--font-space-ext",
  weight: "400 700",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

const raleway = localFont({
  src: "./fonts/raleway-latin.woff2",
  variable: "--font-raleway-latin",
  weight: "300 800",
  display: "swap",
  adjustFontFallback: false,
});

const ralewayExt = localFont({
  src: "./fonts/raleway-latin-ext.woff2",
  variable: "--font-raleway-ext",
  weight: "300 800",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

// The app's own UI font, used only inside coded app screens (TutorPhone).
const hanken = localFont({
  src: "./fonts/hanken-grotesk-latin.woff2",
  variable: "--font-app-latin",
  weight: "400 700",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const hankenExt = localFont({
  src: "./fonts/hanken-grotesk-latin-ext.woff2",
  variable: "--font-app-ext",
  weight: "400 700",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

// Site-wide defaults only. Every route sets its own title, description and canonical
// through buildMetadata() in lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "GalenAI: AI Tutor and Study App for MBBS Students", template: `%s | ${SITE.name}` },
  description: SITE.defaultDescription,
  applicationName: SITE.name,
  // Smart App Banner on iOS Safari: a native "Open / Get" bar for the app.
  itunes: { appId: IDS.appStoreId },
  // Search Console and Bing tokens come from IDS in lib/site.ts (empty = no tag; DNS verification needs none).
  verification: {
    ...(IDS.googleSiteVerification ? { google: IDS.googleSiteVerification } : {}),
    ...(IDS.bingSiteVerification ? { other: { "msvalidate.01": IDS.bingSiteVerification } } : {}),
  },
  alternates: { types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: "GalenAI articles" }] } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#fff0e4",
  width: "device-width",
  initialScale: 1,
};

/**
 * Root layout: fonts, analytics and the brand entity schema only.
 * Site chrome (Navbar, Footer) lives in app/(site)/layout.tsx so that ad landing
 * pages in app/(go) ship without it.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${space.variable} ${spaceExt.variable} ${raleway.variable} ${ralewayExt.variable} ${hanken.variable} ${hankenExt.variable} antialiased overflow-x-hidden bg-white`}>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Analytics />
        <RouteProgress />
        {children}
      </body>
    </html>
  );
}
