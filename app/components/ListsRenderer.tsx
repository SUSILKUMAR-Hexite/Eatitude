import { JSX } from "react";
import { MixedWords } from "./MixedWords";
import { Card } from "./Card";
import { div } from "motion/react-client";

export const ListsRenderer = ({ services, label }: { services: any, label?: string }) => {
  return (
    <div className="flex flex-col gap-2">
        {label && <p className="font-bold text-lg md:text-xl lg:text-2xl leading-8 md:leading-10 text-left">{label}</p>}
        <ul className="w-fit md:w-full mx-auto md:mx-0 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(350px,0.6fr))] gap-4 justify-center">
        {services.map((service: any, index: number) => {
            const { title, } = service;

            const numBadge = `${index + 1}.`;

            const serviceTitleProps = {
            attributes: {
                content: `<em>${title}</em>`,
            },
            className:
                "font-bold text-lg lg:text-xl leading-5 md:leading-6",
            tag: "h3" as keyof JSX.IntrinsicElements,
            };

            return (
            <li key={`list-${index}`}>
                <Card className="flex flex-row items-center justify-center gap-2 md:gap-6 px-3 md:px-6 py-3 md:py-4 rounded-xl">
                <div>
                    <span
                    className="text-xl md:text-2xl font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent relative before:content-[attr(data-num)] before:text-[#e4e6e7] before:absolute before:-bottom-px before:left-0.5 before:-z-1"
                    data-num={numBadge}
                    >
                    {numBadge}
                    </span>
                </div>
                <div className="flex-1">
                    <MixedWords {...serviceTitleProps} />
                </div>
                </Card>
            </li>
            );
        })}
        </ul>
    </div>
  );
};