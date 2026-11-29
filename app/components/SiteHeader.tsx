"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LinkType, NavLinksClient } from "./NavLinksClient";
import { MobileNavigation } from "./MobileNavigation";

/**
 * Header shell: transparent over the hero, solid with a hairline once the
 * page scrolls, hides on scroll-down and comes back on scroll-up. Owns the
 * mobile menu state (the overlay lives outside the transformed bar so its
 * `position: fixed` covers the viewport).
 */
export const SiteHeader = ({
  links,
  logo,
  cta,
  mobileCta,
}: {
  links: LinkType[];
  logo: ReactNode;
  cta: ReactNode;
  mobileCta: ReactNode;
}) => {
  const headerRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu when the page changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  // Scroll state, written straight to data attributes (no re-render per frame).
  const lockRef = useRef(false);
  useEffect(() => {
    lockRef.current = menuOpen || megaOpen;
  }, [menuOpen, megaOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header.dataset.scrolled = String(y > 8);
      if (lockRef.current || y < 120) {
        header.dataset.hidden = "false";
      } else if (y > lastY + 6) {
        header.dataset.hidden = "true";
      } else if (y < lastY - 6) {
        header.dataset.hidden = "false";
      }
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (headerRef.current && (menuOpen || megaOpen)) headerRef.current.dataset.hidden = "false";
  }, [menuOpen, megaOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  return (
    <header
      ref={headerRef}
      className="site-header w-full"
      data-scrolled="false"
      data-hidden="false"
      data-mega={megaOpen}
      data-menu={menuOpen}
    >
      <div className="header-bar">
        <nav aria-label="Primary" className="container-x flex h-full items-center gap-6">
          {logo}
          <div className="flex-1">
            <NavLinksClient links={links} onOpenChange={setMegaOpen} />
          </div>
          <div className="ml-auto flex items-center gap-3">
            {cta}
            <button
              ref={toggleRef}
              type="button"
              className="burger lg:hidden"
              aria-label="Menu Toggler"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </div>
      <MobileNavigation
        links={links}
        open={menuOpen}
        onClose={closeMenu}
        toggleRef={toggleRef}
        cta={mobileCta}
      />
    </header>
  );
};
