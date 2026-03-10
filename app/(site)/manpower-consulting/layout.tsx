import type { Metadata } from "next";

const CURRENT_URL = 'manpower-consulting';

export const metadata: Metadata = {
  title: "Eatitude | Manpower consulting",
  description: "Expert Restaurant Manpower Supplier Services By Eatitude | Enhance Your Dining Experience With Skilled Staff",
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
