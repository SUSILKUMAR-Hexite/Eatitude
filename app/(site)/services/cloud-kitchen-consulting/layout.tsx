import type { Metadata } from "next";
import { BASE_URL } from "../layout";

const CURRENT_URL = 'cloud-kitchen-consulting';

export const metadata: Metadata = {
  title: "Eatitude | Cloud Kitchen Consulting – Build Profitable Delivery Kitchens",
  description: "Cloud kitchen consulting services to build scalable, profitable food businesses | Expert menu, workflow & cost strategies for delivery success",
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
