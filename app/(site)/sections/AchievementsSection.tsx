import { Section } from "@components";
import { GroupedEditorBlock } from "@/utils/types";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { Odometer } from "@/components/motion/Odometer";
import { Stagger } from "@/components/motion/Stagger";
import clsx from "clsx";

const ACHIEVEMENTS_QUERY = `query indexPageData {
  acfOptionsAchievements {
    achievements {
      achievement {
        achievementStats
        achievementTitle
        achievementIcon
        fieldGroupName
      }
    }
  }
}`;

type Achievement = { achievementTitle: string; achievementStats: number | string; achievementIcon: string };

/**
 * Bento grid of stats: the first achievement is a full-width featured tile,
 * the rest sit in a balanced 2-column grid. Each number rolls like an odometer.
 */
export const AchievementsBody = async ({ className }: { className?: string } = {}) => {
  const data = await fetchQueryData(ACHIEVEMENTS_QUERY);

  if(!data) return null;

  const { achievement: achievements } =
    data?.acfOptionsAchievements?.achievements;

    if(!achievements) return null;

  return (
    <div className={clsx("w-full", className)}>
      <Stagger as="ul" className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {(achievements as Achievement[]).map((achievement, index: number) => {
          const { achievementTitle, achievementStats, achievementIcon } =
            achievement;
          const featured = index === 0;
          return (
            <li key={`achievement-${index}`} className={clsx(featured && "col-span-2")}>
              <div
                className={clsx(
                  "group relative flex h-full overflow-hidden border border-line bg-surface transition-colors duration-200 hover:border-brand",
                  featured
                    ? "flex-col gap-10 p-7 sm:flex-row sm:items-end sm:justify-between md:p-10"
                    : "flex-col gap-6 p-4 sm:gap-8 sm:p-6 md:p-7",
                )}
              >
                {featured && (
                  <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 aspect-square w-80 rounded-full bg-[radial-gradient(closest-side,rgb(233_111_36/0.18),transparent)]" />
                )}
                <div
                  className={clsx(
                    "relative grid shrink-0 place-items-center rounded-full border border-line text-brand transition-transform duration-300 group-hover:-translate-y-1",
                    featured ? "h-16 w-16 sm:order-last" : "h-10 w-10 sm:h-12 sm:w-12",
                  )}
                >
                  <div
                    className={clsx("achievement-icon", featured ? "h-7 w-7" : "h-5 w-5")}
                    title={`${achievementTitle} Icon`}
                    dangerouslySetInnerHTML={{ __html: achievementIcon }}
                  />
                </div>
                <div className="relative mt-auto flex flex-col-reverse gap-2">
                  <p className={clsx("font-medium text-muted", featured ? "text-base md:text-lg" : "text-xs sm:text-sm md:text-base")}>
                    {achievementTitle}
                  </p>
                  <span className="sr-only">{achievementStats}</span>
                  <Odometer
                    digits={String(achievementStats)}
                    suffix="+"
                    className={clsx(
                      "font-bold tracking-[-0.045em] text-text",
                      featured
                        ? "text-[clamp(4rem,2.5rem+5vw,8rem)]"
                        : "text-[clamp(1.9rem,1.2rem+2.6vw,4rem)]",
                    )}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </Stagger>
    </div>
  );
};

const extendedComponentMap = {
  ...componentMap,
  achievementsBody: AchievementsBody,
};

const extendedClassMap = {
  ...classMap,
  leading: "section-head reveal lg:col-span-4 lg:sticky lg:top-32 lg:self-start lg:[&>h2]:text-[clamp(2.4rem,1.4rem+1.9vw,3.4rem)]",
  achievementsBody: "lg:col-span-8",
};

export const AchievementsSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="border-y border-line bg-surface/40 py-24 md:py-32">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
        <BlockRenderer
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
          blocks={blocks}
        />
      </div>
    </Section>
  );
};
