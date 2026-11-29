import { BlockRenderer } from "@/utils/BlockRenderer";
import { classMap, componentMap } from "@/pageUtils";
import { fetchQueryData } from "@/utils/fetchQueryData";
import { GroupedEditorBlock } from "@/utils/types";
import { Section, MixedWords } from "@components";
import { StackCards } from "@/components/motion/StackCards";
import { JSX } from "react";
import clsx from "clsx";

const OUR_PROCESS_QUERY = `query indexPageData {
 acfOptionsOurProcess {
    ourProcess {
      ourProcess {
        ourProcessDescription
        ourProcessIcon
        ourProcessTitle
      }
    }
  }
}`;

type ProcessStep = { title: string; description: string; icon: string };

/**
 * Process steps as stacking cards (desktop: each card pins and the next one
 * slides over it) / a vertical stepper with a filling progress line (mobile).
 */
export const ProcessCards = ({ infos, className }: { infos: ProcessStep[]; className?: string }) => (
  <StackCards className={clsx("flex w-full flex-col gap-8 lg:gap-0", className)}>
    {infos.map((info, index: number) => {
      const { description, icon, title } = info;
      const num = String(index + 1).padStart(2, "0");

      const infoTitleProps = {
        attributes: {
          content: `<em>${title}</em>`,
        },
        className: "text-display-md font-bold uppercase tracking-[-0.01em]",
        tag: "h3" as keyof JSX.IntrinsicElements,
      };

      return (
        <li
          key={`process-${index}`}
          data-card=""
          className="stack-card relative pl-14 lg:pb-[14vh] lg:pl-0 lg:last:pb-0"
          style={{ "--i": index } as React.CSSProperties}
        >
          <span
            aria-hidden
            data-num={num}
            className="num-badge absolute left-0 top-0 z-10 grid h-9 w-9 place-items-center rounded-full border border-brand bg-bg text-[0.6875rem] font-semibold text-brand lg:hidden"
          />
          <article
            data-card-inner=""
            className="stack-card-inner relative overflow-hidden border border-line bg-surface p-6 md:p-10 lg:grid lg:min-h-[24rem] lg:grid-cols-12 lg:gap-10 lg:p-12"
          >
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 hidden aspect-square w-80 rounded-full border border-line lg:block" />
            <div className="flex items-start justify-between gap-6 lg:col-span-4 lg:flex-col">
              <span aria-hidden data-num={num} className="num-display hidden lg:block" />
              <div
                className="h-12 w-12 text-brand lg:h-16 lg:w-16"
                dangerouslySetInnerHTML={{ __html: icon }}
              />
            </div>
            <div className="mt-8 flex flex-col justify-end gap-4 lg:col-span-7 lg:col-start-6 lg:mt-0">
              <MixedWords {...infoTitleProps} />
              <span className="max-w-xl text-lead font-light text-muted">
                {description}
              </span>
            </div>
          </article>
        </li>
      );
    })}
  </StackCards>
);

const OurProcessBody = async ({ className }: { className?: string }) => {
  const data = await fetchQueryData(OUR_PROCESS_QUERY);

  if (!data) return null;

  const { ourProcess: ourProcesses } = data?.acfOptionsOurProcess?.ourProcess;

  if (!ourProcesses) return null;

  const modified = (ourProcesses as { ourProcessDescription: string; ourProcessIcon: string; ourProcessTitle: string }[]).map((process) => {
    const {ourProcessDescription, ourProcessIcon, ourProcessTitle} = process;

    return {title: ourProcessTitle, description: ourProcessDescription, icon: ourProcessIcon}
  })

  return <ProcessCards infos={modified} className={className} />
};

const extendedComponentMap = {
  ...componentMap,
  ourProcessBody: OurProcessBody,
};

const extendedClassMap = {
  ...classMap,
  ourProcessBody: "mt-14 lg:mt-20",
};

export const OurProcessSection = ({
  blocks,
}: {
  blocks: GroupedEditorBlock[];
}) => {
  return (
    <Section className="py-24 md:py-32 lg:py-40">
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
