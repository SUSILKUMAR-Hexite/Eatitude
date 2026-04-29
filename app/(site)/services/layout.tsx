import type { Metadata } from "next";

const CURRENT_URL = 'services';

export const BASE_URL = 'services';

export const metadata: Metadata = {
  title: "Eatitude | Restaurant & Food Business Consulting Services",
  description: "Your food cost is bleeding profit. Eatitude's F&B consulting fixes that: menu, ops, margins. All of it.",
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
