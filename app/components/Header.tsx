import Image from "next/image";
import Link from "next/link";
import { CTA } from "@components";
import { LinkType } from "./NavLinksClient";
import { SiteHeader } from "./SiteHeader";
import { SERVICES } from "@/utils/site";

const links: LinkType[] = [
  { url: "/", name: "Home" },
  { url: "/#our-story-section", name: "Our Story" },
  {
    url: "/services",
    name: "Our Services",
    children: SERVICES.map(({ path, name, description }) => ({ url: path, name, description })),
  },
  // {url: '/#testimonials-section', name: 'Testimonials'},
  { url: "/about-us", name: "About Us" },
  { url: "/blogs", name: "Blog" },
  { url: "/career", name: "Careers" },
];

export const Header = () => {
  const CTAProps = {
    attributes: {
      content: '<a href="/contact"><span>Contact Us</span></a>',
    },
    className: "hidden md:inline-flex whitespace-nowrap !py-3 !text-[0.8125rem]",
  };

  const mobileCTAProps = {
    attributes: {
      content: '<a href="https://wa.me/919600045168"><span>Contact Us</span></a>',
    },
    className: "w-full justify-between !py-4 !text-base",
  };

  return (
    <SiteHeader
      links={links}
      logo={
        <Link href="/" className="block w-24 lg:w-28 shrink-0">
          <Image
            src="/eatitude_logo_orange_white.svg"
            alt="Eatitude Logo"
            className="object-contain w-full h-auto"
            width={150}
            height={120}
            loading="eager"
          />
        </Link>
      }
      cta={<CTA {...CTAProps} />}
      mobileCta={<CTA {...mobileCTAProps} />}
    />
  );
};
