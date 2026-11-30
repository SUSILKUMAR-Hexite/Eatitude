import Image from "next/image";
import { CTA } from "@components";
import { MobileNavigation } from "./MobileNavigation";
import Link from "next/link";
import clsx from "clsx";
import { LinkType, NavLinksClient } from "./NavLinksClient";
import { SERVICES } from "@/utils/site";

const links: LinkType[] = [
  {url: '/', name: 'Home'},
  {url: '/#our-story-section', name: 'Our Story'},
  {
    url: '/services',
    name: 'Our Services',
    children: SERVICES.map(({path, name}) => ({url: path, name})),
  },
  // {url: '/#testimonials-section', name: 'Testimonials'},
  {url: '/about-us', name: 'About Us'},
  {url: '/blog', name: 'Blog'},
  {url: '/career', name: 'Careers'}
]

export const Header = () => {
  
  const CTAProps = {
    attributes: {
      content: '<a href="/contact"><span>Contact Us</span></a>'
    },
    className: 'text-xs lg:text-sm hidden md:inline-block text-center whitespace-nowrap'
  }

  return (
    <header className="w-full header rounded-b-2xl sticky top-0 z-40">
      {/* Background on its own layer: a backdrop-filter on <header> itself would
          trap the fixed mobile menu inside the header. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 rounded-b-2xl backdrop-blur-xl"
        style={{
          background: "linear-gradient(#0c0c0ce6, #181a1be6)",
          boxShadow: "rgb(41, 26, 16) -1px -1px 1px inset",
        }}
      />
      <nav className="max-w-7xl mx-auto px-6 md:px-10 flex gap-4 items-center">
        <div className="w-24 h-20 md:w-32 md:h-28 min-w-24">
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
