import type { Metadata } from "next";

const CURRENT_URL = '/thank-you';

export const metadata: Metadata = {
  title: "Eatitude | Thank You",
  description: "",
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
