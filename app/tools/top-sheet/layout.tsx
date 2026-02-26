import type { Metadata } from "next";
import Head from "next/head";

export const CURRENT_URL = "top-sheet";

export const metadata: Metadata = {
  title: "Eatitude | Tools",
  alternates: {
    canonical: `${process.env.SITE_URL}/${CURRENT_URL}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      {children}
    </>
  );
}
