import type { Metadata } from "next";
import { BASE_URL } from "../layout";

const CURRENT_URL = "hospitality-consulting";

export const metadata: Metadata = {
  title: "Eatitude | Hospitality Consulting (F&B) – Elevate Service & Guest Experience",
  description:
    "F&B-focused hospitality consulting to improve service standards, staff training, and customer experience | Build consistent and scalable hospitality systems",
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
