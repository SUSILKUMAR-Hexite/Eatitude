import type { Metadata } from "next";

const CURRENT_URL = 'cafe-consulting';
import { BASE_URL } from "../layout";

export const metadata: Metadata = {
  title: "Eatitude | Café Consulting Services",
  description: "At Eatitude, India's leading food and beverage consultants, we help café owners and entrepreneurs build spaces that are as profitable as they are inviting. No matter where you are—just starting, scaling up, or wanting to revive your business, our expert café consultants bring 25+ years of F&B experience to every cup, counter, and concept.",
  alternates: {
    canonical: `${process.env.SITE_URL}/${BASE_URL}/${CURRENT_URL}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
