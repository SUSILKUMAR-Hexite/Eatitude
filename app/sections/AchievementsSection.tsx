import { Card, Section } from "@components";
import { GroupedEditorBlock } from "@/utils/types";
import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";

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

export const AchievementsBody = async () => {
  const data = await fetchQueryData(ACHIEVEMENTS_QUERY);

  if(!data) return null;

  const { achievement: achievements } =
    data?.acfOptionsAchievements?.achievements;

    if(!achievements) return null;

  return (
    <div>
      <ul className="flex flex-wrap gap-4 justify-center">
        {achievements.map((achievement: any, index: number) => {
          const { achievementTitle, achievementStats, achievementIcon } =
            achievement;
          return (
            <li key={`achievement-${index}`}>
              <Card className="p-6 flex gap-4 rounded-xl md:w-fit">
                <div
                  className="achievement-icon w-6 h-6 lg:w-8 lg:h-8"
                  title={`${achievementTitle} Icon`}
                  dangerouslySetInnerHTML={{ __html: achievementIcon }}
                  style={{ color: "#E96F24" }}
                />
                <div className="achievement-body flex flex-col flex-1 gap-4">
                  <p className="text-sm md:text-base lg:text-lg font-semibold">
                    {achievementTitle}
                  </p>
                  <span className="sr-only">{achievementStats}</span>
                  <span
                    className="w-40 h-8 md:h-10 mb-4 md:mb-6 text-3xl md:text-4xl font-bold"
                    style={
                      {
                        "--achievement-count": achievementStats,
                      } as React.CSSProperties
                    }
                  />
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const extendedComponentMap = {
  ...componentMap,
  achievementsBody: AchievementsBody,
};

export const AchievementsSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="max-w-5xl relative my-6">
      <div className="bubble orange top-left opacity-40 blur-[2px]" />
      <div className="bubble gray bottom-right opacity-40 blur-[2px]" />
      <BlockRenderer
        classMap={classMap}
        componentMap={extendedComponentMap}
        blocks={blocks}
      />
    </Section>
  );
};
