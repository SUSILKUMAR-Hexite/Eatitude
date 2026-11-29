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

/** Horizontal band of big numbers separated by hairlines; each rolls like an odometer. */
export const AchievementsBody = async ({ className }: { className?: string } = {}) => {
  const data = await fetchQueryData(ACHIEVEMENTS_QUERY);

  if(!data) return null;

  const { achievement: achievements } =
    data?.acfOptionsAchievements?.achievements;

    if(!achievements) return null;

  return (
    <div className={clsx("w-full", className)}>
      <Stagger as="ul" className="hairline-grid grid grid-cols-2 border-t border-line md:grid-cols-4 xl:grid-cols-7">
        {(achievements as Achievement[]).map((achievement, index: number) => {
          const { achievementTitle, achievementStats, achievementIcon } =
            achievement;
          return (
            <li key={`achievement-${index}`}>
              <div className="flex h-full flex-col gap-10 px-4 py-7 sm:px-6 lg:py-9">
                <div
                  className="achievement-icon h-6 w-6 text-brand"
                  title={`${achievementTitle} Icon`}
                  dangerouslySetInnerHTML={{ __html: achievementIcon }}
                />
                <div className="mt-auto flex flex-col-reverse gap-2">
                  <p className="min-h-10 text-sm font-medium leading-5 text-muted">
                    {achievementTitle}
                  </p>
                  <span className="sr-only">{achievementStats}</span>
                  <Odometer
                    digits={String(achievementStats)}
                    suffix="+"
                    className="text-[clamp(2.1rem,1.4rem+2.2vw,3.3rem)] font-bold tracking-[-0.04em] text-text"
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
  achievementsBody: "mt-14 lg:mt-20",
};

export const AchievementsSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="border-y border-line bg-surface/40 py-24 md:py-32">
      <div className="container-x">
        <BlockRenderer
          classMap={extendedClassMap}
          componentMap={extendedComponentMap}
          blocks={blocks}
        />
      </div>
    </Section>
  );
};
