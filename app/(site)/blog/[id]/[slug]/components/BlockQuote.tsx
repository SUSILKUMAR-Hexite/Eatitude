import { GroupedEditorBlock } from "@/utils/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- untyped WordPress blocks
const Quotes = ({blocks}: {blocks: any}) => {

  if(blocks.length == 0) return;
  
  return <div>
    {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- untyped WordPress blocks
      blocks.map((block: any, index: number) => {
        const id = block?.innerBlocks ?? index;
        const content = block?.attributes?.content ?? "";

        return <p className="quote-text text-display-sm font-light italic leading-snug text-text" key={id} dangerouslySetInnerHTML={{__html: content}}/>
      })
    }
  </div>
}

export const BlockQuote = ({block}: {block: GroupedEditorBlock}) => {
  const blocks = block.innerBlocks ?? [];

  return (
    <blockquote className="secondary my-6 flex flex-col gap-4">
      {blocks.map((block: GroupedEditorBlock) => {
              const { clientId, type } = block;

              const attributes = block?.attributes ?? {};
      
              const innerBlocks = block?.innerBlocks ?? [];
      
              switch (type) {
                case "CoreGroup":
                  return <Quotes blocks={innerBlocks} key={clientId} />;
                case "CoreParagraph":
                  return <p className="quote-author secondary text-sm tracking-wide text-brand-soft" key={clientId} dangerouslySetInnerHTML={{__html: attributes?.content ?? ""}}/>;
              }
            })}
    
      {/* <div>
        <p className="quote-text italic blog-text font-light tracking-wide">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book.
        </p>
      </div>
      <p className="quote-author mt-2 text-right blog-text secondary">
        - Chef Koushik
      </p> */}
    </blockquote>
  );
};
