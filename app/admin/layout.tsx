import { Montserrat, Poppins } from "next/font/google";
import "./index.css";
import type { Metadata } from "next";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Eatitude Admin",
  robots: { index: false, follow: false, nocache: true },
};

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en" data-scroll-behavior="smooth">
        <body
          className={`${montserrat.variable} ${poppins.variable} antialiased`}
        >
            <div className="flex flex-col min-h-full">
                {children}
            </div>
        </body>
      </html>
  );
}
