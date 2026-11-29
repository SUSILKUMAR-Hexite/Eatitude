import clsx from "clsx";
import { Stagger } from "./motion/Stagger";

type WeServeFor = { weServeFor: string };

/**
 * Interactive pill grid of the businesses Eatitude serves (replaces the old
 * marquee). Pills stagger in; hovering one fills it orange.
 */
export const PillCloud = ({ items, className }: { items: WeServeFor[]; className?: string }) => (
  <Stagger as="ul" className={clsx("flex flex-wrap content-start gap-2.5", className)}>
    {items.map(({ weServeFor }, index: number) => (
      <li key={`we-serve-for-${index}`}>
        <span className="pill">{weServeFor}</span>
      </li>
    ))}
  </Stagger>
);
