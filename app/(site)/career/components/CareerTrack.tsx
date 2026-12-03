"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import clsx from "clsx";
import { MixedWords } from "@/components/MixedWords";

export type Track = "internal" | "external";
export type Opening = { careerTitle: string; careerDescription: string; careerIcon?: string };

/** Labels sent with the application so the team can tell the two apart in the email. */
export const TRACK_LABEL: Record<Track, string> = {
  internal: "Internal – Eatitude",
  external: "External – Restaurant",
};

/**
 * Roles in Eatitude's own team. Restaurant (external) roles come from
 * WordPress (Careers options); edit this list to change the internal ones.
 */
export const INTERNAL_OPENINGS: Opening[] = [
  { careerTitle: "F&B Business Consultant", careerDescription: "Shape restaurant concepts from feasibility to launch." },
  { careerTitle: "Operations Consultant", careerDescription: "Build the systems and SOPs that keep kitchens profitable." },
  { careerTitle: "Culinary R&D Chef", careerDescription: "Develop menus and recipes for brands across India." },
  { careerTitle: "Business Development Executive", careerDescription: "Bring new restaurant partners to Eatitude." },
  { careerTitle: "Digital Marketing Executive", careerDescription: "Grow food brands online, from launch campaigns to reviews." },
  { careerTitle: "HR & Recruitment Executive", careerDescription: "Find and place the right talent for our restaurant partners." },
];

const PATHS: Record<Track, { tag: string; title: string; text: string }> = {
  internal: {
    tag: "Internal",
    title: "Work at Eatitude",
    text: "Join our consulting team and help build restaurant brands, from concept and menus to operations and marketing.",
  },
  external: {
    tag: "External",
    title: "Work at our partner restaurants",
    text: "We recruit for the restaurants, cafés and kitchens we consult for. Apply once and we match you to the right kitchen.",
  },
};

type Ctx = { track: Track; setTrack: (t: Track) => void; post: string; choose: (t: Track, post: string) => void };
const TrackContext = createContext<Ctx | null>(null);

export const useCareerTrack = () => useContext(TrackContext);

export const CareerTrackProvider = ({ children }: { children: ReactNode }) => {
  const [track, setTrackState] = useState<Track>("internal");
  const [post, setPost] = useState("");
  const setTrack = (t: Track) => {
    setTrackState(t);
    setPost("");
  };
  const choose = (t: Track, p: string) => {
    setTrackState(t);
    setPost(p);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return <TrackContext.Provider value={{ track, setTrack, post, choose }}>{children}</TrackContext.Provider>;
};

/** Plain-text title ("Head Chef <br/> (Chef de Cuisine)" → "Head Chef (Chef de Cuisine)"). */
export const plainTitle = (html: string) => html.replace(/<br\s*\/?>\s*\/?/gi, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/** Two-way Internal / External switch, shared by the openings and the form. */
export const TrackSwitch = ({ className, compact = false }: { className?: string; compact?: boolean }) => {
  const ctx = useCareerTrack();
  if (!ctx) return null;
  return (
    <div role="tablist" aria-label="Job type" className={clsx("grid grid-cols-2 gap-3 sm:gap-4", className)}>
      {(Object.keys(PATHS) as Track[]).map((t) => {
        const active = ctx.track === t;
        return (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={compact ? undefined : "career-openings"}
            onClick={() => ctx.setTrack(t)}
            className={clsx(
              "group relative flex flex-col items-start border text-left transition-[border-color,background-color] duration-300",
              compact ? "gap-1 px-4 py-3 sm:px-5 sm:py-4" : "gap-3 p-5 sm:p-7 md:p-8",
              active ? "border-brand bg-ember/60" : "border-line bg-surface/40 hover:border-line-strong",
            )}
          >
            <span className={clsx("text-micro font-semibold uppercase", active ? "text-brand" : "text-muted")}>
              {PATHS[t].tag}
            </span>
            <span className={clsx("font-semibold leading-tight", compact ? "text-sm sm:text-base" : "text-lg sm:text-xl md:text-2xl")}>
              {PATHS[t].title}
            </span>
            {!compact && (
              <span className="hidden text-sm font-light leading-6 text-muted sm:block">{PATHS[t].text}</span>
            )}
            <span
              aria-hidden
              className={clsx(
                "absolute right-4 top-4 h-3 w-3 rounded-full border transition-colors sm:right-5 sm:top-5",
                active ? "border-brand bg-brand" : "border-line-strong",
              )}
            />
          </button>
        );
      })}
    </div>
  );
};

const ArrowIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="row-arrow mt-1.5">
    <path d="M5 19 19 5m0 0H9m10 0v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DotIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-full w-full">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="3" fill="currentColor" />
  </svg>
);

/** Openings for the selected job type; clicking a role pre-fills the form below. */
export const CareerOpenings = ({ external }: { external: Opening[] }) => {
  const ctx = useCareerTrack();
  if (!ctx) return null;
  const { track, choose } = ctx;
  const list = track === "internal" ? INTERNAL_OPENINGS : external;

  return (
    <div id="career-openings" role="tabpanel" className="flex flex-col gap-6">
      <p className="text-sm font-light leading-6 text-muted sm:hidden">{PATHS[track].text}</p>
      <ul key={track} className="grid w-full grid-cols-1 border-t border-line lg:grid-cols-2 lg:gap-x-12 lg:border-t-0">

        {list.map((job, i) => (
          <li key={`${track}-${i}`} className="hover-row w-full border-b border-line lg:[&:nth-child(-n+2)]:border-t">
            <button
              type="button"
              onClick={() => choose(track, plainTitle(job.careerTitle))}
              className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 py-6 text-left md:gap-6 md:py-7"
            >
              {job.careerIcon ? (
                <span className="mt-0.5 h-7 w-7 text-brand" dangerouslySetInnerHTML={{ __html: job.careerIcon }} />
              ) : (
                <span className="mt-0.5 h-7 w-7 text-brand"><DotIcon /></span>
              )}
              <span>
                <MixedWords
                  attributes={{ content: `<em>${job.careerTitle}</em>` }}
                  className="text-lg font-semibold leading-snug md:text-xl"
                  tag="h3"
                />
                <span className="mt-1.5 block text-sm font-light leading-6 text-muted">{job.careerDescription}</span>
                <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-brand">Apply for this role</span>
              </span>
              <ArrowIcon />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
