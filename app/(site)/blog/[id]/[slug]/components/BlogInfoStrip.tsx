import Link from "next/link";
import { formattedDate } from "@/utils/formatGmtTime"
import { SITE } from "@/utils/site";

export const BlogInfoStrip = ({postedOn, readingTime}: {postedOn: string, readingTime: number}) => {
  const {year, month, day} = formattedDate(postedOn);

    return (
        <div className="flex gap-4 w-full justify-between secondary blog-info-strip">
            <p className="font-extralight text-xs md:text-sm">
              <span>By </span>
              <Link href="/about-us" rel="author" className="font-normal hover:text-[#e27735]">
                Chef {SITE.founder.name}
              </Link>
              <span aria-hidden> · </span>
              <span className="posted-on">Posted On: </span>
              <time dateTime={postedOn ? new Date(postedOn + "Z").toISOString() : undefined}>{`${month} ${day}, ${year}`}</time>
            </p>
            <p className="font-extralight text-xs md:text-sm min-read">
              <span>{readingTime} min read</span>
            </p>
          </div>
    )
}