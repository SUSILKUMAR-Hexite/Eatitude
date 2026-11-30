"use client";
import { useId, useState } from "react";
import clsx from "clsx";
import { Card } from "./Card";
import classNames from "./Accordian.module.css";

const accordionIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24"><path fill="currentColor" d="M19 11h-6V5a1 1 0 0 0-2 0v6H5a1 1 0 0 0 0 2h6v6a1 1 0 0 0 2 0v-6h6a1 1 0 0 0 0-2"/></svg>`;

export const Accordion = ({ accordionData }: { accordionData: any[] }) => {
  const {accordionCard, content, bullets} = classNames;

  const accordionID = useId();

  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const addID = (index: number) => `${accordionID}-${index}`;

  const toggle = (index: number) => {
    const idIntegrated = addID(index);
    setOpenIndex((prev) => (prev === idIntegrated ? null : idIntegrated));
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-4 lg:gap-5">
      {accordionData.map((data: any, index: number) => {
        const isOpen = openIndex === addID(index);

        const label = data.label;
        const lists = data.lists;
        const desc = data.desc;

        return (
          <Card
            key={`level-1-${index}`}
            className={
              `pl-6 pr-4 rounded-lg py-2 ${accordionCard}`
            }
          >
            <h3 className="m-0">
              <button
                type="button"
                id={`${addID(index)}-q`}
                aria-expanded={isOpen}
                aria-controls={`${addID(index)}-a`}
                onClick={() => toggle(index)}
                className="w-full py-2 flex items-center gap-2 cursor-pointer text-left"
              >
                <span className="flex-1 text-sm md:text-base lg:text-lg xl:text-xl font-semibold">
                  {label}
                </span>
                <span
                  aria-hidden
                  className={clsx(
                    "shrink-0 w-6 h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 transition-transform",
                    { "-rotate-45": isOpen }
                  )}
                  style={{ color: "#E96F24" }}
                  dangerouslySetInnerHTML={{ __html: accordionIcon }}
                />
              </button>
            </h3>
            {/* Answers stay in the HTML (collapsed with CSS) so search engines can read them. */}
            <div
              id={`${addID(index)}-a`}
              role="region"
              aria-labelledby={`${addID(index)}-q`}
              className={clsx(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
              )}
            >
            <div className="overflow-hidden">
              {desc && (
                <p className={`text-xs md:text-sm lg:text-base mb-3 leading-6 ${content} pl-4 text-pretty`} dangerouslySetInnerHTML={{__html: desc}}/>
              )}
              {lists && (
                <ul className={`ml-2 flex flex-col gap-2 mb-3 lg:mb-5 ${bullets}`}>
                  {lists.map((subData: any, subIndex: number) => {
                    const subLabel = subData.label;
                    const subLists = subData.lists;
                    const subDesc = subData.desc;
                    return (
                      <li
                        key={`level-2-${subIndex}`}
                        className="pl-4"
                      >
                        <span dangerouslySetInnerHTML={{__html: subLabel}} className="text-xs md:text-sm lg:text-base"/>
                        {subLists && (
                          <div>
                            <ul className="ml-3 mt-3 flex flex-col gap-4">
                              {subLists.map(
                                (subChildData: any, subChildIndex: number) => {
                                  const subChildLabel = subChildData.label;

                                  return (
                                    <li
                                      key={`level-3-${subChildIndex}`}
                                    >
                                      <span className="text-xs md:text-sm lg:text-base xl:text-lg text-pretty">{subChildLabel}</span>
                                    </li>
                                  );
                                }
                              )}
                            </ul>
                            {subDesc && (
                              <p className="mt-4 leading-6">{subDesc}</p>
                            )}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};
