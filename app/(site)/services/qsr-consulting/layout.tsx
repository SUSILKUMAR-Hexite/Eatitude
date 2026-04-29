import type { Metadata } from "next";
import { BASE_URL } from "../layout";

const CURRENT_URL = "qsr-consulting";

export const metadata: Metadata = {
  title: "Eatitude | QSR Consulting – Build Fast & Scalable Food Brands",
  description:
    "QSR consulting services to design fast, efficient, and profitable quick service restaurants | Expert menu, workflow, and cost optimization",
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
