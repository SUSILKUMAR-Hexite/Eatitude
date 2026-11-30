'use client';
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type LinkType = {url: string, name: string, children?: LinkType[]}

const Chevron = ({ open }: { open: boolean }) => (
  <svg aria-hidden xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={clsx("w-3 h-3 inline-block ml-1 transition-transform", { "rotate-180": open })}>
    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9 6 6 6-6"/>
  </svg>
);

export const NavLinksClient = ({links}: {links: LinkType[]}) => {
    const path = usePathname();
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [lastPath, setLastPath] = useState(path);

    // Close any open dropdown when the page changes.
    if (lastPath !== path) {
      setLastPath(path);
      setOpenIndex(null);
    }

    // Small delay so moving the mouse from the link down to the menu doesn't close it.
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const cancelClose = () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      closeTimer.current = null;
    };
    const open = (index: number) => { cancelClose(); setOpenIndex(index); };
    const close = () => { cancelClose(); setOpenIndex(null); };
    const closeSoon = () => {
      cancelClose();
      closeTimer.current = setTimeout(() => setOpenIndex(null), 200);
    };

    // Touch screens have no hover: the first tap on a parent link opens its menu
    // instead of navigating. Remember whether it was already open when the tap began
    // (the browser fires focus/mouse events before the click).
    const tap = useRef<{ touch: boolean; wasOpen: boolean }>({ touch: false, wasOpen: false });
    const listRef = useRef<HTMLUListElement | null>(null);

    // Tapping/clicking anywhere outside the nav closes an open menu.
    useEffect(() => {
      if (openIndex === null) return;
      const onPointerDown = (e: PointerEvent) => {
        if (!listRef.current?.contains(e.target as Node)) setOpenIndex(null);
      };
      document.addEventListener("pointerdown", onPointerDown);
      return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [openIndex]);

    return (
        <ul ref={listRef} className="gap-4 justify-center flex-wrap hidden md:flex header-links">
            {links.map(({url, name, children}, index: number) => {
              const isActive = path === url || !!children?.some((c) => c.url === path);
              const isOpen = openIndex === index;

              return (
                <li
                  // Dropdown items are positioned against the full-width header (static li),
                  // so the menu is centred on the screen rather than under this link.
                  className={clsx("px-2 text-xs lg:text-sm", {'active': isActive, 'static!': children, 'is-open': isOpen})}
                  key={`header-link-${index}`}
                  onPointerEnter={children ? (e) => { if (e.pointerType === "mouse") open(index); } : undefined}
                  onPointerLeave={children ? (e) => { if (e.pointerType === "mouse") closeSoon(); } : undefined}
                  onFocus={children ? () => open(index) : undefined}
                  onBlur={children ? (e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
                  } : undefined}
                  onKeyDown={children ? (e) => { if (e.key === "Escape") close(); } : undefined}
                >
                  <Link className="relative tracking-wider highlight inline-flex items-center"
                   href={url}
                   onPointerDown={(e) => {
                     tap.current = { touch: e.pointerType !== "mouse", wasOpen: isOpen };
                   }}
                   onClick={(e) => {
                     if (children && tap.current.touch && !tap.current.wasOpen) {
                       e.preventDefault();
                       open(index);
                       return;
                     }
                     close();
                   }}
                   aria-haspopup={children ? "true" : undefined}
                   aria-expanded={children ? isOpen : undefined}>
                    {name}
                    {children && <Chevron open={isOpen} />}
                  </Link>
                  {children && (
                    // The transparent top padding bridges the gap between the link
                    // (middle of the header) and the menu (just below the header).
                    <div
                      className={clsx(
                        "absolute left-1/2 -translate-x-1/2 top-[calc(50%+12px)] pt-[52px] z-50",
                        isOpen ? "block" : "hidden"
                      )}
                    >
                      <ul
                        className="nav-dropdown w-[min(600px,90vw)] grid grid-cols-2 gap-x-6 gap-y-1 p-5 rounded-xl backdrop-blur-xl"
                        style={{
                          background: "linear-gradient(#0c0c0cf2, #181a1bf2)",
                          boxShadow: "inset 1px 1px 2px #606060, inset -1px -1px 1px #291a10, 0 12px 30px rgba(0,0,0,.4)",
                        }}
                      >
                        <li className="col-span-2 text-xs lg:text-sm pb-2 mb-1 border-b border-white/10">
                          <Link href={url} className="tracking-wide font-medium text-[#e27735]" onClick={close}>
                            View all services →
                          </Link>
                        </li>
                        {children.map((child) => (
                          <li key={child.url} className={clsx("text-xs lg:text-sm py-1.5", {'active': path === child.url})}>
                            <Link href={child.url} className="tracking-wide" onClick={close}>
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
    )
}
