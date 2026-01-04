import type { Metadata } from "next";

const CURRENT_URL = 'menu-innovation-and-strategy';

export const metadata: Metadata = {
  title: "Eatitude | Menu Innovation and Strategy",
  description: "We believe every great menu tells a story. Our approach combines strategic analysis, creative innovation, and operational practicality to ensure your menu not only looks good but also performs well.",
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
