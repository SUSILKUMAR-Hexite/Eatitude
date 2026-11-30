"use client";

import { CTA } from "@components";

import { useState } from "react";
import { LinkType } from "./NavLinksClient";

const hamburgerIcon = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" width="100%" height="100%" viewBox="0 0 24 24"><g stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path d="M20 7H4M20 12H4M20 17H4"/></g></svg>`;

const closeIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="100%" height="100%"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m18 18-6-6m0 0L6 6m6 6 6-6m-6 6-6 6"/></svg>`;

export const MobileNavigation = ({links}: {links: LinkType[]}) => {
  const [isNavClosed, setIsNavClosed] = useState(true);

  const toggleNavigation = () => setIsNavClosed((prevState) => !prevState);

  const closeNavigation = () => setIsNavClosed(true);

  const CTAProps = {
    attributes: {
      content: '<a href="https://wa.me/919600045168"><span>Contact Us</span></a>'
    },
    className: 'text-xs lg:text-sm inline-block w-fit text-center whitespace-nowrap mt-10'
  }

  return (
    <>
      <button
        className="w-6 h-6 flex md:hidden"
        dangerouslySetInnerHTML={{ __html: hamburgerIcon }}
        onClick={toggleNavigation}
        aria-label="Menu Toggler"
      />
      <div
        className="w-fit h-full overflow-y-auto fixed z-2 top-0 min-w-[300px] rounded-r-2xl backdrop-blur-lg p-6 md:hidden mobile-menu transition-[3s]"
        style={{
          background: "linear-gradient(#0c0c0ccc, #181a1bcc)",
          boxShadow: "rgb(41, 26, 16) -1px -1px 1px inset",
          right: isNavClosed ? '-100%' : '0',
        }}
      >
        <button
          className="w-6 h-6 ml-auto block"
          dangerouslySetInnerHTML={{ __html: closeIcon }}
          onClick={toggleNavigation}
          aria-label="Toggle Navigation Visibility"
        />
        <div className="mt-10 flex flex-col">
          <ul className="flex flex-col gap-6">
            {
              links.map(({url, name, children}, index: number) =>
              (
                <li className="relative" key={`header-mobile-nav-link-${index}`}>
                  <a href={url} className="pl-4 w-full inline-block" onClick={closeNavigation}>
                    {name}
                  </a>
                  {children && (
                    <ul className="mt-3 ml-6 flex flex-col gap-3 text-sm font-light opacity-90">
                      {children.map((child) => (
                        <li key={child.url}>
                          <a href={child.url} onClick={closeNavigation}>{child.name}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
              )
            }
          </ul>
          <CTA {...CTAProps}/>
        </div>
      </div>
    </>
  );
};
