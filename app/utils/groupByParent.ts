import { GroupedEditorBlock, EditorBlock } from "./types";

function groupByParent(blocks: EditorBlock[]): GroupedEditorBlock[] {
  const map: Record<string, GroupedEditorBlock> = {};
  const roots: GroupedEditorBlock[] = [];

  blocks.forEach((block) => {
    map[block.clientId] = { ...block, innerBlocks: [] };
  });

  blocks.forEach((block) => {
    if (block.parentClientId) {
      const parent = map[block.parentClientId];
      if (parent) {
        parent.innerBlocks.push(map[block.clientId]);
      }
    } else {
      roots.push(map[block.clientId]);
    }
  });

  return roots;
}

export default groupByParent;
