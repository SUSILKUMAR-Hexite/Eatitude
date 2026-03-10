import type { Metadata } from "next";

const CURRENT_URL = 'material-sourcing';

export const metadata: Metadata = {
  title: "Eatitude | Material Sourcing",
  description: "Elevate your culinary creations with our expert consulting services for food items and ingredients. We guide you in sourcing the best materials to enhance flavor, quality, and sustainability in your kitchen.",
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
