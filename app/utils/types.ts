export type EditorBlock = {
  clientId: string;
  type: string;
  parentClientId: string | null;
  anchor?: string;
  attributes?: {
    content?: string;
    level?: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- untyped WordPress/GraphQL data (data layer kept unchanged)
    [key: string]: any;
  };
};

export interface ClassMapType {
  leading ?: string;
  title?: string;
  titleCnt ?: string;
  leadingSubTitle ?: string;
  descriptionContainer ?: string;
  description ?: string;
  descriptionCnt ?: string;
  fancyCTA ?: string;
  subtitleCnt?: string;
  subtitle?: string;
  ourStoryArticle?: string;
  ourStoryFigure?: string;
  ourStoryCoverImage?: string;
  ourStoryFigureCaption?: string;
  ourStoryTertiaryWrapper?: string;
  achievementsBody?: string;
}

export type ClassMapKey = keyof ClassMapType;

export interface AttrsType {
  content?: string;
    level?: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- untyped WordPress/GraphQL data (data layer kept unchanged)
    [key: string]: any;
    anchor?: ClassMapKey
}

export type GroupedEditorBlock = {
  clientId: string;
  type: string;
  parentClientId: string | null;
  anchor?: string;
  attributes?: AttrsType;
  innerBlocks: GroupedEditorBlock[];
};

export interface SectionObjType {
  id: string;
  component: React.ReactNode;
}