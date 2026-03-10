import type { Metadata } from "next";

const CURRENT_URL = 'management-consulting';

export const metadata: Metadata = {
  title: "Eatitude | Management Consulting",
  description: "Elevate Your F&B; Business With An Expert Management Consulting Solution",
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
