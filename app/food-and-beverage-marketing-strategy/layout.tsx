import type { Metadata } from "next";

const CURRENT_URL = 'food-and-beverage-marketing-strategy';

export const metadata: Metadata = {
  title: "Eatitude | Food & Beverage Marketing Strategy",
  description: "Innovative F&B Marketing Tactics To Spice Up Your Business",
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
