import { SectionLeading } from "./components/SectionLeading"
import { MixedWords } from "./components/MixedWords"
import { CTA } from "./components/CTA"
import { ClassMapType } from "./utils/types"

export const componentMap = {
  // leading: SectionLeading,
  fancyCTA: CTA,
  titleCnt: MixedWords,
  descriptionCnt: MixedWords,
  subtitleCnt: MixedWords,
}

export const classMap: ClassMapType = {
  leading: 'flex flex-col gap-3 md:gap-5',
  title: 'font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center',
  titleCnt: 'font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center',
  subtitle: 'text-sm md:text-base lg:text-lg text-center font-extralight',
  subtitleCnt: 'text-sm md:text-base lg:text-lg text-center font-extralight',
  description: '',
  fancyCTA: '',
}

export const tagMap = {
  title: 'h2'
}