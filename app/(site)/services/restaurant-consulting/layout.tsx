import type { Metadata } from "next";
import { BASE_URL } from "../layout";

const CURRENT_URL = "restaurant-consulting";

export const metadata: Metadata = {
  title: "Eatitude | Restaurant Consulting Services",
  description: "Restaurant Consulting Services That Transform Your Business",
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
