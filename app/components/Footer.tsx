import Image from "next/image";
import Link from "next/link";
import { SERVICES, SITE } from "@/utils/site";
import { Reveal } from "./motion/Reveal";

const MAP_URL = `https://www.google.com/maps?q=${SITE.geo.latitude},${SITE.geo.longitude}`;
const WHATSAPP_URL = `https://wa.me/${SITE.phone.replace(/\D/g, "")}`;
const PHONE_LABEL = SITE.phone.replace(/-/g, " ");

const icons = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.2 9h3.6v12H3.2V9Zm6 0h3.4v1.7h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45V21h-3.55v-5.9c0-1.4-.03-3.22-1.96-3.22-1.97 0-2.27 1.53-2.27 3.12V21H9.2V9Z" />
    </svg>
  ),
};

const socials = [
  { href: "https://www.instagram.com/eatitude_consultants/", title: "Eatitude's Instagram URL", icon: icons.instagram },
  { href: "https://twitter.com/Eatitude_?s=20&t=1jVK0xONVg6xgQD9btP8Bg", title: "Eatitude's X URL", icon: icons.x },
  { href: "https://www.facebook.com/eatitudeconsultants/", title: "Eatitude's Facebook URL", icon: icons.facebook },
  { href: "https://www.linkedin.com/company/eatitude-consultants/", title: "Eatitude's LinkedIn URL", icon: icons.linkedin },
];

const headingClass = "secondary mb-6 text-xs font-medium tracking-[0.18em] text-muted";
const linkItemClass = "text-sm font-light leading-5";
const linkClass = "u-link text-text/80 hover:text-text";

export const Footer = () => {
  const date = new Date();

  return (
    <footer className="relative w-full border-t border-line bg-bg">
      <section className="container-x pb-8 pt-20 text-text lg:pt-28">
        <aside className="grid items-end gap-x-10 gap-y-8 border-b border-line pb-14 lg:grid-cols-12 lg:pb-20">
          <div className="w-28 lg:col-span-12">
            <Image
              src="/eatitude_logo_orange_white.svg"
              alt="Eatitude Logo"
              className="h-auto w-full object-contain"
              width={150}
              height={150}
            />
          </div>
          <Reveal as="h3" className="secondary max-w-[15ch] text-[clamp(2.5rem,1.3rem+5.4vw,6.4rem)] font-light leading-[0.98] tracking-[-0.03em] lg:col-span-8">
            Crafted with Flavour, <span className="text-brand-gradient font-normal">driven by passion.</span>
          </Reveal>
          <div className="flex flex-col gap-6 lg:col-span-4 lg:pb-3">
            <p className="max-w-sm text-sm font-light leading-6 text-muted">
              Eatitude helps F&B brands grow with bold ideas and tasty strategies.
            </p>
            <ul className="flex gap-2">
              {socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.title}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line text-text transition-[transform,border-color,color] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-brand hover:text-brand [&>svg]:h-[1.05rem] [&>svg]:w-[1.05rem]"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 pt-14 sm:gap-x-8 md:grid-cols-4">
          <div className="md:col-start-1 md:row-start-1">
            <h4 className={headingClass}>Quick Links</h4>
            <ul className="flex flex-col gap-3">
              <li className={linkItemClass}>
                <Link className={linkClass} href="/#hero-section">Home</Link>
              </li>
              <li className={linkItemClass}>
                <Link className={linkClass} href="/#our-story-section">Our Story</Link>
              </li>
              <li className={linkItemClass}>
                <Link className={linkClass} href="/services">Our Services</Link>
              </li>
              {/* <li className={linkItemClass}>
                <a href="/#testimonials-section">Testimonials</a>
              </li> */}
              <li className={linkItemClass}>
                <Link className={linkClass} href="/about-us">About us</Link>
              </li>
              <li className={linkItemClass}>
                <Link className={linkClass} href="/contact">Contact Us</Link>
              </li>
              <li className={linkItemClass}>
                <Link className={linkClass} href="/blogs">Blogs</Link>
              </li>
            </ul>
          </div>
          {[
            { title: "Consulting", items: SERVICES.slice(0, 6), place: "md:col-start-2 md:row-start-1 md:row-span-2" },
            { title: "Services", items: SERVICES.slice(6), place: "md:col-start-3 md:row-start-1 md:row-span-2" },
          ].map((group) => (
            <div key={group.title} className={group.place}>
              <h4 className={headingClass}>{group.title}</h4>
              <ul className="flex flex-col gap-3">
                {group.items.map((service) => (
                  <li key={service.path} className={linkItemClass}>
                    <Link className={linkClass} href={service.path}>
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="md:col-start-1 md:row-start-2">
            <h4 className={headingClass}>Legal & Info</h4>
            <ul className="flex flex-col gap-3">
              <li className={linkItemClass}>
                <Link className={linkClass} href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li className={linkItemClass}>
                <Link className={linkClass} href="/terms-conditions">Terms & Conditions</Link>
              </li>
              <li className={linkItemClass}>
                <Link className={linkClass} href="/career">Careers</Link>
              </li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1 md:col-start-4 md:row-start-1 md:row-span-2">
            <h4 className={headingClass}>Contact</h4>
            <ul className="flex flex-col gap-5">
              <li className={linkItemClass}>
                <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="group flex gap-2 items-center">
                  <span className="leading-6 text-text/80 transition-colors group-hover:text-text">
                    Eatitude Head Quarters,<br/> II Floor, No 18, <br/>VGP 2nd Main Road, <br/>East Coast Rd, Uthandi, <br/>Chennai - 600119
                  </span>
                </a>
              </li>
              <li className={linkItemClass}>
                <a
                  href={`mailto:${SITE.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2 items-center"
                >
                  <span className="u-link text-text/80 hover:text-text">{SITE.email}</span>
                </a>
              </li>
              <li className={linkItemClass}>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex gap-2 items-center">
                  <span className="u-link text-text/80 hover:text-text">{PHONE_LABEL}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-light tracking-wide text-muted">
            © {date.getFullYear()} Eatitude. All Rights Reserved.
          </span>
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              rel="nofollow"
              prefetch={false}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium tracking-wide text-muted transition-colors hover:border-brand hover:text-brand"
            >
              <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Admin login
            </Link>
            <span aria-hidden className="h-px w-24 bg-brand-gradient sm:w-40" />
          </div>
        </div>
      </section>
    </footer>
  );
};
