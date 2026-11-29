import { MixedWords } from "./components/MixedWords"
import { CTA } from "./components/CTA"
import { ClassMapType } from "./utils/types"

export const componentMap = {
  fancyCTA: CTA,
  titleCnt: MixedWords,
  descriptionCnt: MixedWords,
  subtitleCnt: MixedWords,
}

// Default styles for the shared WordPress anchors. `section-head` renders the
// index eyebrow + display title + muted subtitle pattern (see index.css).
export const classMap: ClassMapType = {
  leading: 'section-head reveal',
  title: '',
  titleCnt: '',
  subtitle: '',
  subtitleCnt: '',
  description: 'text-lead font-light text-muted',
  fancyCTA: '',
}

export const tagMap = {
  title: 'h2'
}
