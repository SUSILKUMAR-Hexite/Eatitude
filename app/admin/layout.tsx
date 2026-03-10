import { Montserrat, Poppins } from "next/font/google";
import "./index.css";
import Head from "next/head";
import LogoutButton from "./components/LogOutBtn";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <html lang="en" data-scroll-behavior="smooth">
        <body
          className={`${montserrat.variable} ${poppins.variable} antialiased`}
        >
            <div className="flex flex-col min-h-full">
                {children}
            </div>
        </body>
      </html>
    </>
  );
}
