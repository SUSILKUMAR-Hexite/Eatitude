import type { Metadata } from "next";
import { BASE_URL } from "../layout";

const CURRENT_URL = "food-beverage-business-consulting";

export const metadata: Metadata = {
  title: "Eatitude | F&B Business Consulting – Profitable Food Brands",
  description:
    "F&B business consulting to plan, launch, and scale profitable food ventures | Get expert strategy, operations, and cost optimization.",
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
