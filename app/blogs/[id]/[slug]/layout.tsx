import type { Metadata } from "next";

const CURRENT_URL = '/blogs/';

export const metadata: Metadata = {
  title: "Eatitude | Blog",
  description: "Fresh Insights, Tasty Trends - Explore Our Blog!",
  alternates: {
    canonical: `${process.env.SITE_URL}/${CURRENT_URL}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
