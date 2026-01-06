import { JSX, useId } from "react";
import {Card, MixedWords} from '@components';

export const FancyCard = ({infos}:{infos: any}) => {
    const uniqueId = useId();
    
    return <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.8fr))] gap-12 md:gap-16 mt-8 md:mt-12 lg:mt-14 pl-6 lg:pl-10 justify-center">
          {infos.map((info: any, index: number) => {
            const { description, icon, title } =
              info;
    
            const infoTitleProps = {
              attributes: {
                content: `<em>${title}</em>`,
              },
              className:
                "font-bold text-lg md:text-xl lg:text-2xl leading-8 md:leading-10 mb-1 md:mb-2 lg:mb-3 uppercase ml-8",
              tag: "h3" as keyof JSX.IntrinsicElements,
            };
    
            return (
              <li
                key={`${uniqueId}-${index}`}
                className="with-hovering-badge top-left relative w-full max-w-[450px]"
              >
                <Card className="rounded-2xl p-5 lg:p-6 h-full">
                  <MixedWords {...infoTitleProps} />
                  <span className="mt-2 md:mt-3 leading-6 md:leading-7 text-xs md:text-sm font-light">
                    {description}
                  </span>
                </Card>
                <div className="badge flex items-center justify-center w-fit p-4">
                  <div
                    className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10"
                    style={{ color: "#E96F24" }}
                    dangerouslySetInnerHTML={{ __html: icon }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
}