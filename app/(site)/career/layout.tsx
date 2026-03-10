import type { Metadata } from "next";

const CURRENT_URL = 'career';

export const metadata: Metadata = {
  title: "Eatitude | Career",
  description: "Explore exciting career opportunities with us! Browse our latest job openings and find a role that fuels your passion and advances your career in the dynamic food and beverage industry.",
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
