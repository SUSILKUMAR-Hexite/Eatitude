"use client";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type LinkType = { url: string; name: string; description?: string; children?: LinkType[] };

const Chevron = () => (
  <svg aria-hidden xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="nav-chevron">
    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9 6 6 6-6" />
  </svg>
);

const Arrow = ({ className }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={className}>
    <path d="M5 19 19 5m0 0H9m10 0v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Desktop navigation. The Services item opens a full-width mega menu:
 * hover with a mouse (short close delay), first tap opens it on touch,
 * focus opens it for keyboard users; Esc, blur, clicking outside and route
 * changes close it.
 */
export const NavLinksClient = ({
  links,
  onOpenChange,
}: {
  links: LinkType[];
  onOpenChange?: (open: boolean) => void;
}) => {
  const path = usePathname();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [lastPath, setLastPath] = useState(path);

  // Close any open dropdown when the page changes.
  if (lastPath !== path) {
    setLastPath(path);
    setOpenIndex(null);
  }

  useEffect(() => {
    onOpenChange?.(openIndex !== null);
  }, [openIndex, onOpenChange]);

  // Small delay so moving the mouse from the link down to the menu doesn't close it.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const open = (index: number) => {
    cancelClose();
    setOpenIndex(index);
  };
  const close = () => {
    cancelClose();
    setOpenIndex(null);
  };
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
    <ul ref={listRef} className="hidden lg:flex items-center justify-center gap-7 xl:gap-9">
      {links.map(({ url, name, children }, index: number) => {
        const isActive = path === url || !!children?.some((c) => c.url === path);
        const isOpen = openIndex === index;

        return (
          <li
            className={clsx("nav-item", { active: isActive, "is-open": isOpen })}
            key={`header-link-${index}`}
            onPointerEnter={
              children
                ? (e) => {
                    if (e.pointerType === "mouse") open(index);
                  }
                : undefined
            }
            onPointerLeave={
              children
                ? (e) => {
                    if (e.pointerType === "mouse") closeSoon();
                  }
                : undefined
            }
            onFocus={children ? () => open(index) : undefined}
            onBlur={
              children
                ? (e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
                  }
                : undefined
            }
            onKeyDown={
              children
                ? (e) => {
                    if (e.key === "Escape") close();
                  }
                : undefined
            }
          >
            <Link
              className="nav-link"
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
              aria-expanded={children ? isOpen : undefined}
            >
              {name}
              {children && <Chevron />}
            </Link>
            {children && (
              <div className="mega" data-open={isOpen}>
                <div className="container-x grid grid-cols-12 gap-10 py-10">
                  <div className="col-span-3 flex flex-col justify-between border-r border-line pr-8">
                    <Link
                      href={url}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-soft hover:text-text transition-colors"
                      onClick={close}
                    >
                      View all services →
                    </Link>
                    <span aria-hidden className="mt-10 block h-px w-16 bg-brand" />
                  </div>
                  <ul className="col-span-9 grid grid-cols-3 gap-x-8">
                    {children.map((child) => (
                      <li key={child.url}>
                        <Link
                          href={child.url}
                          className={clsx("mega-link", { active: path === child.url })}
                          onClick={close}
                        >
                          <span className="mega-name">
                            {child.name}
                            <Arrow className="mega-arrow" />
                          </span>
                          {child.description && <span className="mega-desc">{child.description}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};
