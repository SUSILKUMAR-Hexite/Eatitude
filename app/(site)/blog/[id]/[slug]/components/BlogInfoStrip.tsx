import Link from "next/link";
import { formattedDate } from "@/utils/formatGmtTime"
import { SITE } from "@/utils/site";

export const BlogInfoStrip = ({postedOn, readingTime}: {postedOn: string, readingTime: number}) => {
  const {year, month, day} = formattedDate(postedOn);

    return (
        <div className="secondary flex w-full flex-wrap items-center justify-between gap-4 border-y border-line py-4 text-muted">
            <p className="text-xs font-light md:text-sm">
              <span>By </span>
              <Link href="/about-us" rel="author" className="u-link font-medium text-text">
                Chef {SITE.founder.name}
              </Link>
              <span aria-hidden> · </span>
              <span className="posted-on text-line-strong">Posted On: </span>
              <time dateTime={postedOn ? new Date(postedOn + "Z").toISOString() : undefined}>{`${month} ${day}, ${year}`}</time>
            </p>
            <p className="min-read text-xs font-light tabular-nums md:text-sm">
              <span>{readingTime} min read</span>
            </p>
          </div>
    )
}