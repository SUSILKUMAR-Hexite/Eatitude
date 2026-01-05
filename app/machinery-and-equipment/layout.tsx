import type { Metadata } from "next";

const CURRENT_URL = 'machinery-and-equipment';

export const metadata: Metadata = {
  title: "Eatitude | Machinery and Equipment",
  description: "Comprehensive Kitchen Equipment Consulting For Your Culinary Success",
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
