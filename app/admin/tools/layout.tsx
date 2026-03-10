import Link from "next/link";
import Image from "next/image";
import LogoutButton from "../components/LogOutBtn";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eatitude Tools",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header
        className="w-full bg-linear-to-b header from-[#e5a178] to-[#a7653d] rounded-b-2xl"
        style={{
          background: "linear-gradient(#0c0c0ccc, #181a1bcc)",
          boxShadow: "rgb(41, 26, 16) -1px -1px 1px inset",
        }}
      >
        <nav className="py-1 px-8 flex items-center justify-between">
          <div className="w-24 h-20 min-w-24">
            <Link href="/">
              <Image
                src="/eatitude_logo_orange_white.svg"
                alt="Eatitude Logo"
                className="object-contain w-full h-full"
                width={150}
                height={120}
                loading="eager"
              />
            </Link>
          </div>
          <LogoutButton />
        </nav>
      </header>
      <main className="flex flex-1 flex-col justify-center items-center overflow-hidden min-w-[300px]">
        {children}
      </main>
    </>
  );
}
