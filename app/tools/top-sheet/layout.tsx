import type { Metadata } from "next";

export const CURRENT_URL = 'top-sheet';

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
  return <>{children}</>;
}
