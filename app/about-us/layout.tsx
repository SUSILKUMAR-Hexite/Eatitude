import type { Metadata } from "next";

const CURRENT_URL = 'about-us';

export const metadata: Metadata = {
  title: "Eatitude | About Us",
  description: "Eatitude began as a Food & Beverage Business Consulting. Serving the F&B Industry for over 2 decades, founded on a passion for transforming traditional dining experiences. Today, we stand as global leaders in restaurant consulting, helping clients around the world innovate and thrive in the competitive food and beverage industry.",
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
