// pageRenderer.tsx
import React, { ReactNode } from "react";
import { GroupedEditorBlock } from "./types";

type SectionProps = {
  blocks: GroupedEditorBlock[];
};

type SectionComponentType = React.ComponentType<SectionProps>;

type ComponentRef = {
  id: string;
  component: ReactNode;
};

export function pageRenderer(
  blocks: GroupedEditorBlock[],
  sectionMap: Record<string, SectionComponentType>
): ComponentRef[] {
  const result: ComponentRef[] = [];

  blocks.forEach((block) => {
    const { clientId, innerBlocks = [], anchor } = block;

    if (!anchor) return;

    const SectionComp = sectionMap[anchor];
    if (!SectionComp) return;

    result.push({
      id: clientId,
      component: <SectionComp blocks={innerBlocks} />,
    });
  });

  return result;
}
