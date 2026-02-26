import Image from "next/image";
import { CTA } from "@components";
import { MobileNavigation } from "./MobileNavigation";
import Link from "next/link";
import clsx from "clsx";
import { NavLinksClient } from "./NavLinksClient";

const links = [
  {url: '/', name: 'Home'},
  {url: '/#our-story-section', name: 'Our Story'},
  {url: '/#our-services-section', name: 'Our Services'},
  // {url: '/#testimonials-section', name: 'Testimonials'},
  // {url: '/blog', name: 'Blogs'}
  {url: '/career', name: 'Careers'}
]

export const Header = () => {
  
  const CTAProps = {
    attributes: {
      content: '<a href="https://wa.me/919600046043"><span>Contact Us</span></a>'
    },
    className: 'text-xs lg:text-sm hidden md:inline-block text-center whitespace-nowrap'
  }

  return (
    <header
      className="w-full bg-linear-to-b header from-[#e5a178] to-[#a7653d] rounded-b-2xl"
      style={{
        background: "linear-gradient(#0c0c0ccc, #181a1bcc)",
        boxShadow: "rgb(41, 26, 16) -1px -1px 1px inset",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 flex gap-4 items-center">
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
        <div className="flex-1">
          <NavLinksClient links={links}/>
        </div>
        <div className="w-fit ml-auto">
          <CTA {...CTAProps}/>
        </div>
        <MobileNavigation links={links}/>
      </nav>
    </header>
  );
};
