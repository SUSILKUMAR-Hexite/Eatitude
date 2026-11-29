"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import clsx from "clsx";
import { LinkType } from "./NavLinksClient";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen mobile menu. Opens with a clip-path circle growing from the
 * hamburger, links enter staggered, services sit in an expandable group and
 * the CTA is at the bottom. Locks page scroll, traps focus, closes on Esc and
 * on navigation (handled by the parent).
 */
export const MobileNavigation = ({
  links,
  open,
  onClose,
  toggleRef,
  cta,
}: {
  links: LinkType[];
  open: boolean;
  onClose: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
  cta: ReactNode;
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [groupOpen, setGroupOpen] = useState<number | null>(null);

  // Grow the circle from the hamburger's centre.
  useEffect(() => {
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    if (!open || !panel || !toggle) return;
    const rect = toggle.getBoundingClientRect();
    panel.style.setProperty("--cx", `${rect.left + rect.width / 2}px`);
    panel.style.setProperty("--cy", `${rect.top + rect.height / 2}px`);
  }, [open, toggleRef]);

  // Scroll lock, focus trap and Escape.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const focusFirst = window.setTimeout(() => {
      panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    }, 120);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = [
        toggleRef.current,
        ...panel.querySelectorAll<HTMLElement>(FOCUSABLE),
      ].filter((el): el is HTMLElement => !!el && !el.closest("[inert]"));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusFirst);
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = previousOverflow;
    };
  }, [open, onClose, toggleRef]);

  return (
    <div
      ref={panelRef}
      id="mobile-menu"
      className="mobile-menu lg:hidden"
      data-open={open}
      inert={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="container-x flex min-h-full flex-col pb-10 pt-[calc(var(--header-h)+1.5rem)]">
        <ul className="flex flex-col">
          {links.map(({ url, name, children }, index: number) => {
            const expanded = groupOpen === index;
            const groupId = `mobile-group-${index}`;
            return (
              <li
                className="m-item border-b border-line"
                style={{ "--i": index } as React.CSSProperties}
                key={`header-mobile-nav-link-${index}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <a
                    href={url}
                    className="block flex-1 py-4 text-display-sm font-semibold"
                    onClick={onClose}
                  >
                    {name}
                  </a>
                  {children && (
                    <button
                      type="button"
                      className="acc-icon shrink-0"
                      style={expanded ? { transform: "rotate(135deg)", borderColor: "var(--color-brand)" } : undefined}
                      aria-label="Show services"
                      aria-expanded={expanded}
                      aria-controls={groupId}
                      onClick={() => setGroupOpen(expanded ? null : index)}
                    />
                  )}
                </div>
                {children && (
                  <div className="m-group" data-open={expanded} id={groupId} inert={!expanded}>
                    <div>
                      <ul className="flex flex-col gap-1 pb-5 pl-1">
                        {children.map((child) => (
                          <li key={child.url}>
                            <a
                              href={child.url}
                              onClick={onClose}
                              className={clsx(
                                "flex items-center gap-3 py-2 text-[0.95rem] font-light text-muted transition-colors hover:text-text",
                              )}
                            >
                              <span aria-hidden className="h-px w-3 bg-brand" />
                              {child.name}
                            </a>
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
        <div className="m-item mt-auto pt-10" style={{ "--i": links.length } as React.CSSProperties}>
          {cta}
        </div>
      </div>
    </div>
  );
};
