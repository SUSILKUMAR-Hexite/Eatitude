import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eatitude Tools | Top Sheet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
    </>
  );
}
