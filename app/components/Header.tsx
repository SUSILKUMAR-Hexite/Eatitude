import Image from "next/image";
import { CTA } from "./CTA";

export const Header = () => {
  return (
    <header className="w-full bg-linear-to-b header from-[#e5a178] to-[#a7653d] rounded-b-2xl" style={{background: 'linear-gradient(#0c0c0ccc, #181a1bcc)', boxShadow: 'rgb(41, 26, 16) -1px -1px 1px inset'}}>
      <nav className="max-w-7xl mx-auto px-6 md:px-10 flex gap-4 text-[#e4e6e7] items-center">
        <div className="w-24 h-20 min-w-24">
          <Image
            src="/eatitude_logo_orange_white.svg"
            alt="Eatitude Logo"
            className="object-contain w-full h-full"
            width={150}
            height={120}
          />
        </div>
        <div className="flex-1">
          <ul className="flex gap-4 justify-center flex-wrap">
            <li className="px-5 text-xs lg:text-sm">
              <a className="tracking-wider" href="#hero-section">Home</a>
            </li>
            <li className="px-5 text-xs lg:text-sm">
              <a className="tracking-wider" href="#our-story-section">Our Story</a>
            </li>
            <li className="px-5 text-xs lg:text-sm">
              <a className="tracking-wider" href="#our-services-section">Our Services</a>
            </li>
            <li className="px-5 text-xs lg:text-sm">
              <a className="tracking-wider" href="#testimonials-section">Testimonials</a>
            </li>
          </ul>
        </div>
        <div className="w-fit ml-auto">
          <CTA href="https://wa.me/919600045168" className="text-sm lg:text-base inline-block text-center whitespace-nowrap">Contact Us</CTA>
        </div>
      </nav>
    </header>
  );
};
