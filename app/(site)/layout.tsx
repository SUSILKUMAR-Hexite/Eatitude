import type { Metadata, Viewport } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./index.css";
import Script from "next/script";
import { Footer, Header } from "../components";
import { Notice } from "../components/Notice";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { JsonLd } from "../components/JsonLd";
import { pageMetadata } from "@/utils/pageMetadata";
import { organizationSchema } from "@/utils/schema";
import { SITE, SITE_URL } from "@/utils/site";
import { MotionManager } from "../components/motion/MotionManager";

// Montserrat is a variable font: one file covers every weight.
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

// Poppins is only used for the `.secondary` class, at these weights.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const home = pageMetadata({
  title: "Restaurant & F&B Consultants in Chennai, India | Eatitude",
  absoluteTitle: true,
  description:
    "Eatitude is a Chennai food and beverage consultancy helping restaurants, cafés, QSRs and cloud kitchens across India plan, launch and grow profitably.",
  path: "/",
});

export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(SITE_URL),
  // Child pages set a keyword-first title; the brand is appended here.
  title: {
    default: "Restaurant & F&B Consultants in Chennai, India | Eatitude",
    template: `%s | ${SITE.name}`,
  },
  applicationName: SITE.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0c",
  // The site is natively dark: stops phone browsers (Samsung Internet, Chrome
  // "dark mode for web pages") from re-colouring it, which turned the orange red.
  colorScheme: "dark",
};

const GTM_ID = "GTM-M94BPDVR";

// Content-freshness signal for crawlers: when this build was deployed.
const UPDATED_AT = new Date().toISOString();

// Runs before first paint: enables the scroll-reveal styles. If the motion
// runtime has not started after 4s (script blocked/failed), the class is
// removed again so no content can stay hidden.
const JS_FLAG = `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__eatitudeMotion)document.documentElement.classList.remove("js")},4000);`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
        <meta property="og:updated_time" content={UPDATED_AT} />
      </head>
      <body
        className={`${montserrat.variable} ${poppins.variable} antialiased`}
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <JsonLd data={organizationSchema()} />
        <div className="site-shell flex flex-col min-h-full">
          <Notice />
          <Header />
          <div className="site-body flex flex-1 flex-col">
            <Breadcrumbs />
            {children}
          </div>
          <Footer />
        </div>
        <MotionManager />
        {/* Loads after the page is interactive so it does not block rendering. */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </body>
    </html>
  );
}
