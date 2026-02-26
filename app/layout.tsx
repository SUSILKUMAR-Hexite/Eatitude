import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Footer, Header } from "./components";
import { Notice } from "./components/Notice";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eatitude | Leading Food and Beverage Consultants in India",
  description: "Eatitude is a modern food brand redefining everyday meals with bold flavours, quality ingredients, and thoughtfully crafted dining experiences.",
  alternates: {
    canonical: process.env.SITE_URL || "",
  },
};

const GTM_ID = "GTM-M94BPDVR";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Script
        dangerouslySetInnerHTML={{
          __html: `(
          function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0], 
            j=d.createElement(s), 
            dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          }
        )(window,document,'script','dataLayer','${GTM_ID}');`,
        }}
      />
      <link rel="icon" type="image/x-icon" href="/images/favicon.png" />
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
        <div className="flex flex-col min-h-full">
          <Notice/>
          <Header />
          {children}
          <Footer />
        </div>
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
