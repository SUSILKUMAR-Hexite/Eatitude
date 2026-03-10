import { ClassMapType } from "@/utils/types";
import { GroupWithOnlyText, BlockWithImage, BlockQuote } from "./components";

export const componentMap = {
  blogTextsGroup: GroupWithOnlyText,
  blogImageGroup: BlockWithImage,
  blogBlockQuote: BlockQuote
};

interface ClassMapTypeExtends extends ClassMapType {
 blogImageGroup?: string;
 blogTextsGroup?: string;
 blogDescription?: string;
}

export const classMap: ClassMapTypeExtends = {
  blogDescription: "blog-text font-light text-left",
};

export const tagMap = {};
