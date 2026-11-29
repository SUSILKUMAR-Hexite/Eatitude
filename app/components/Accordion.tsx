"use client";
import { useId, useState } from "react";

type AccordionChild = { label: string; lists?: { label: string }[]; desc?: string };
type AccordionEntry = { label: string; desc?: string; lists?: AccordionChild[] };

/**
 * FAQ / list accordion: hairline rows with a large index number and a "+"
 * that turns into "×". Answers always stay in the HTML (collapsed with CSS)
 * so search engines can read them; collapsed answers are inert.
 */
export const Accordion = ({ accordionData }: { accordionData: AccordionEntry[] }) => {
  const accordionID = useId();

  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const addID = (index: number) => `${accordionID}-${index}`;

  const toggle = (index: number) => {
    const idIntegrated = addID(index);
    setOpenIndex((prev) => (prev === idIntegrated ? null : idIntegrated));
  };

  return (
    <div className="acc mx-auto w-full max-w-5xl">
      {accordionData.map((data, index: number) => {
        const isOpen = openIndex === addID(index);

        const { label, lists, desc } = data;

        return (
          <div key={`level-1-${index}`} className="acc-item">
            <h3 className="m-0">
              <button
                type="button"
                id={`${addID(index)}-q`}
                aria-expanded={isOpen}
                aria-controls={`${addID(index)}-a`}
                onClick={() => toggle(index)}
                className="acc-trigger group"
              >
                <span className="pt-1 text-base font-semibold leading-snug transition-colors group-hover:text-text md:text-lg lg:text-xl">
                  {label}
                </span>
                <span aria-hidden className="acc-icon" />
              </button>
            </h3>
            {/* Answers stay in the HTML (collapsed with CSS) so search engines can read them. */}
            <div
              id={`${addID(index)}-a`}
              role="region"
              aria-labelledby={`${addID(index)}-q`}
              className="acc-panel"
              data-open={isOpen}
              inert={!isOpen}
            >
              <div>
                <div className="acc-body flex flex-col gap-4 pb-8 text-sm font-light leading-7 text-muted md:pl-[calc(2.6ch*1.6+1.5rem)] md:text-base">
                  {desc && <p className="max-w-3xl text-pretty" dangerouslySetInnerHTML={{ __html: desc }} />}
                  {lists && (
                    <ul className="acc-bullets flex max-w-3xl flex-col gap-3">
                      {lists.map((subData, subIndex: number) => {
                        const subLabel = subData.label;
                        const subLists = subData.lists;
                        const subDesc = subData.desc;
                        return (
                          <li key={`level-2-${subIndex}`}>
                            <span dangerouslySetInnerHTML={{ __html: subLabel }} />
                            {subLists && (
                              <div>
                                <ul className="ml-3 mt-3 flex flex-col gap-3">
                                  {subLists.map((subChildData, subChildIndex: number) => (
                                    <li key={`level-3-${subChildIndex}`}>
                                      <span className="text-pretty">{subChildData.label}</span>
                                    </li>
                                  ))}
                                </ul>
                                {subDesc && <p className="mt-4">{subDesc}</p>}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
