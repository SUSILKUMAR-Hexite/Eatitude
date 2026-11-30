import clsx from "clsx";
import { JSX, type ReactNode } from "react";
import { MixedWords } from "../MixedWords";
import { Odometer } from "../motion/Odometer";
import { Stagger } from "../motion/Stagger";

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

export type Step = { title: string; description?: string };

/**
 * "Thinks like an owner" steps: a horizontal scroll-snap track on desktop and
 * a vertical stepper on mobile. Step numbers stay as page text.
 */
export const StepTrack = ({ steps }: { steps: Step[] }) => (
  <div
    className="step-track -mx-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
    tabIndex={0}
    role="region"
    aria-label="Steps"
  >
    <Stagger
      as="ol"
      className="relative flex flex-col gap-0 border-l border-line pl-8 lg:flex-row lg:gap-4 lg:border-l-0 lg:pl-0"
    >
      {steps.map((step, index) => (
        <li
          key={`step-${index}`}
          className="relative pb-10 last:pb-0 lg:w-[min(26rem,80vw)] lg:shrink-0 lg:snap-start lg:pb-0"
        >
          <div className="absolute -left-[calc(2rem+0.45rem)] top-1 h-3.5 w-3.5 rounded-full border border-brand bg-bg lg:hidden" />
          <div className="flex h-full flex-col gap-4 lg:border lg:border-line lg:bg-surface lg:p-8">
            <div className="hidden items-center gap-4 lg:flex" aria-hidden>
              <span className="h-px flex-1 bg-line" />
            </div>
            <span className="text-[clamp(2.5rem,2rem+2vw,4rem)] font-bold leading-none tracking-[-0.05em] text-brand">
              {index + 1}
            </span>
            <p className="text-lg font-semibold leading-snug md:text-xl">{step.title}</p>
            {step.description && (
              <p className="text-sm font-light leading-6 text-muted md:text-base md:leading-7">{step.description}</p>
            )}
          </div>
        </li>
      ))}
    </Stagger>
  </div>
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
    <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-x-10">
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
