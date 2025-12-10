import type { Metadata } from "next";

const CURRENT_URL = '/contact';

export const metadata: Metadata = {
  title: "Eatitude | Contact",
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
