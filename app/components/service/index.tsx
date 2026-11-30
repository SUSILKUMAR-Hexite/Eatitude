import clsx from "clsx";
import { JSX, type ReactNode } from "react";
import { MixedWords } from "../MixedWords";
import { Odometer } from "../motion/Odometer";
import { Stagger } from "../motion/Stagger";
import { SnapSlider } from "../motion/SnapSlider";

/* Shared building blocks for the inner pages (service template, about, …). */

/**
 * Page hero: a centred, symmetric composition (same system as the home hero)
 * with a soft warm glow behind. CSS entrance only, never waits for JS.
 */
export const PageHero = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <section className={clsx("relative isolate w-full overflow-hidden", className)}>
    <div
      aria-hidden
      className="hero-in [--d:0.3s] pointer-events-none absolute -bottom-2/3 left-1/2 -z-10 aspect-square w-[min(120vw,64rem)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(233_111_36/0.14),rgb(233_111_36/0.04)_55%,transparent)]"
    />
    <div className="container-x flex flex-col items-center pb-20 pt-12 md:pb-28 md:pt-16 lg:min-h-[60svh] lg:justify-center">
      <span aria-hidden className="hero-in [--d:0.15s] mb-8 flex items-center justify-center gap-3">
        <span className="h-px w-16 bg-line" />
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        <span className="h-px w-16 bg-line" />
      </span>
      <div className="page-hero relative z-10 flex max-w-5xl flex-col items-center gap-6 text-center md:gap-8">
        {children}
      </div>
    </div>
  </section>
);

/** Shared heading sizes for inner pages. */
export const titleXL = "page-title font-bold";
export const titleLG = "text-display-lg font-bold";
export const titleMD = "text-display-md font-bold";
export const bodyText = "text-lead font-light text-text/80 text-pretty";

/** Splits "200+" / "30%" / "3×" into digits + suffix. */
const splitCount = (count: string) => ({
  digits: count.replace(/\D/g, ""),
  suffix: count.replace(/\d+/g, "").trim(),
});

/** Band of big odometer numbers separated by hairlines. */
export const StatsBand = ({ stats }: { stats: { count: string; label: string }[] }) => {
  if (stats.length === 0) return null;
  return (
    <Stagger as="ul" className="hairline-grid grid w-full grid-cols-2 border-t border-line lg:grid-cols-4">
      {stats.map((stat, index) => {
        const { digits, suffix } = splitCount(stat.count);
        return (
          <li key={`service-stat-${index}`}>
            <div className="flex h-full flex-col-reverse justify-end gap-3 px-4 py-8 sm:px-6 lg:py-10">
              <p className="text-sm font-medium leading-5 text-muted md:text-base">{stat.label}</p>
              <span className="sr-only">{stat.count}</span>
              <Odometer
                digits={digits}
                suffix={suffix || "+"}
                className="text-[clamp(2.4rem,1.6rem+2.6vw,4rem)] font-bold tracking-[-0.04em]"
              />
            </div>
          </li>
        );
      })}
    </Stagger>
  );
};

/** Large figure cards: number, label and supporting line. */
export const FigureCards = ({
  stats,
}: {
  stats: { count: string; label: string; description: string }[];
}) => {
  if (stats.length === 0) return null;
  return (
    <Stagger as="ul" className="grid w-full gap-3 md:grid-cols-3">
      {stats.map((stat, index) => {
        const { digits, suffix } = splitCount(stat.count);
        return (
          <li key={`figure-${index}`} className="w-full">
            <div className="flex h-full flex-col gap-4 border border-line bg-surface p-6 md:p-8">
              <span className="sr-only">{stat.count}</span>
              <Odometer
                digits={digits}
                suffix={suffix || "+"}
                className="text-[clamp(3.25rem,2rem+4vw,6rem)] font-bold tracking-[-0.05em]"
              />
              <span aria-hidden className="h-px w-12 bg-brand" />
              <p className="text-lg font-semibold">{stat.label}</p>
              <p className="text-sm font-light leading-6 text-muted">{stat.description}</p>
            </div>
          </li>
        );
      })}
    </Stagger>
  );
};

export type RowItem = { title: string; description?: string; link?: string };

const RowArrow = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="row-arrow mt-2 shrink-0">
    <path d="M5 19 19 5m0 0H9m10 0v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Numbered rows (replaces the old numbered cards): index, <em> title,
 * optional description (may contain <br>/<b>) and optional link.
 */
export const NumberedRows = ({
  services,
  label,
  columns = 1,
}: {
  services: RowItem[];
  label?: string;
  columns?: 1 | 2;
}) => (
  <div className="flex w-full flex-col gap-6">
    {label && <p className="text-display-sm font-semibold">{label}</p>}
    <Stagger
      as="ul"
      className={clsx("grid w-full border-t border-line", columns === 2 && "md:grid-cols-2 md:gap-x-10")}
    >
      {services.map((service, index) => {
        const { title, description, link } = service;
        const numBadge = `${index + 1}.`;
        const titleProps = {
          attributes: { content: `<em>${title}</em>` },
          className: "text-xl font-semibold leading-snug md:text-2xl",
          tag: "h3" as keyof JSX.IntrinsicElements,
          ...(link && { href: link }),
        };
        return (
          <li key={`row-${index}`} className="hover-row border-b border-line">
            <div className="grid grid-cols-[3rem_1fr_auto] items-start gap-3 py-6 md:grid-cols-[4.5rem_1fr_auto] md:py-7">
              <span className="pt-1 text-sm font-semibold tabular-nums tracking-[0.12em] text-line-strong">
                {numBadge}
              </span>
              <div>
                <MixedWords {...titleProps} />
                {description && (
                  <p
                    className="mt-2 max-w-2xl text-sm font-light leading-6 text-muted md:text-base md:leading-7"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                )}
              </div>
              {link ? <RowArrow /> : <span />}
            </div>
          </li>
        );
      })}
    </Stagger>
  </div>
);

/** A step: plain `title`, or `html` (inline WordPress-style markup rendered via MixedWords). */
export type Step = { title?: string; html?: string; description?: string };

/**
 * Steps as a horizontal card slider (same behaviour as the home Our Services
 * slider): pinned scroll-driven movement on desktop, swipe on mobile, hidden
 * scrollbar, prev/next buttons and a progress bar. Step numbers stay as text.
 */
export const StepTrack = ({ steps, label = "Steps" }: { steps: Step[]; label?: string }) => (
  <SnapSlider
    label={label}
    pin
    className="w-full min-w-0"
    scrollClassName="-mr-4 sm:-mr-6 lg:mr-[calc(50%-50vw)]"
    trackClassName="pr-4 sm:pr-6 lg:pr-[max(2.5rem,calc(50vw-40rem+2.5rem))]"
  >
    {steps.map((step, index) => (
      <li
        key={`step-${index}`}
        className="group w-[82vw] max-w-[26rem] shrink-0 snap-start sm:w-[24rem] lg:w-[26rem]"
      >
        <div className="relative flex h-full min-h-[18rem] flex-col gap-4 overflow-hidden border border-line bg-surface p-7 transition-[transform,border-color] duration-300 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5 group-hover:border-brand md:p-8">
          <span className="text-[clamp(2.75rem,2rem+2.4vw,4.25rem)] font-bold leading-none tracking-[-0.05em] text-brand">
            {index + 1}
          </span>
          <span aria-hidden className="h-px w-12 bg-line transition-colors duration-300 group-hover:bg-brand" />
          {step.html ? (
            <MixedWords className="text-lg font-medium leading-snug md:text-xl" attributes={{ content: step.html }} />
          ) : (
            <p className="text-lg font-semibold leading-snug md:text-xl">{step.title}</p>
          )}
          {step.description && (
            <p className="text-sm font-light leading-6 text-muted md:text-base md:leading-7">{step.description}</p>
          )}
        </div>
      </li>
    ))}
  </SnapSlider>
);

/** Two-column editorial block: heading column + copy column. */
export const EditorialSplit = ({
  heading,
  children,
  className,
  id,
}: {
  heading: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}) => (
  <section id={id} className={clsx("relative w-full py-20 md:py-28", className)}>
    <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-5">{heading}</div>
      <div className="reveal flex flex-col gap-6 lg:col-span-6 lg:col-start-7">{children}</div>
    </div>
  </section>
);

/** Standard inner-page section with a container. */
export const Block = ({
  children,
  className,
  id,
  border = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  border?: boolean;
}) => (
  <section id={id} className={clsx("relative w-full py-20 md:py-28", border && "border-t border-line")}>
    <div className={clsx("container-x flex flex-col gap-12", className)}>{children}</div>
  </section>
);
