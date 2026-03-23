"use client";
import { useId, useState } from "react";
import { motion } from "framer-motion";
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
            <label className="py-2 flex items-center gap-2 group cursor-pointer">
              <span className="flex-1 text-sm md:text-base lg:text-lg xl:text-xl font-semibold">
                {label}
              </span>
              <button
                className="w-6 h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-[#00a54c] cursor-pointer"
                onClick={() => toggle(index)}
              >
                <div
                  className={clsx(
                    "w-full h-full transition-transform pointer-events-none",
                    {
                      "-rotate-45": isOpen,
                    }
                  )}
                  style={{ color: "#E96F24" }}
                  dangerouslySetInnerHTML={{
                    __html: accordionIcon
                  }}
                />
              </button>
            </label>
            <motion.div
              initial={false}
              animate={{
                height: isOpen ? "auto" : 0,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{
                height: { duration: 0.3 },
                opacity: { duration: 0.2 },
              }}
              style={{
                overflow: "hidden",
                pointerEvents: isOpen ? "auto" : "none",
              }}
            >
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
            </motion.div>
          </Card>
        );
      })}
    </div>
  );
};
