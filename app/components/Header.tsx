import Image from "next/image";
import { CTA } from "@components";
import { MobileNavigation } from "./MobileNavigation";
import Link from "next/link";

export const Header = () => {
  const CTAProps = {
    attributes: {
      content: '<a href="https://wa.me/919600045168"><span>Contact Us</span></a>'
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
            />
          </Link>
        </div>
        <div className="flex-1">
          <ul className="gap-4 justify-center flex-wrap hidden md:flex header-links">
            <li className="px-2 text-xs lg:text-sm">
              <a className="tracking-wider highlight" href="/#hero-section">
                Home
              </a>
            </li>
            <li className="px-2 text-xs lg:text-sm">
              <a className="tracking-wider highlight" href="/#our-story-section">
                Our Story
              </a>
            </li>
            <li className="px-2 text-xs lg:text-sm">
              <a className="tracking-wider highlight" href="/#our-services-section">
                Our Services
              </a>
            </li>
            <li className="px-2 text-xs lg:text-sm">
              <a className="tracking-wider highlight" href="/#testimonials-section">
                Testimonials
              </a>
            </li>
            <li className="px-2 text-xs lg:text-sm">
              <Link className="tracking-wider highlight" href="/blogs">
                Blogs
              </Link>
            </li>
          </ul>
        </div>
        <div className="w-fit ml-auto">
          <CTA {...CTAProps}/>
        </div>
        <MobileNavigation/>
      </nav>
    </header>
  );
};
