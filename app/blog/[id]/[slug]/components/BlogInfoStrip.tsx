import { formattedDate } from "@/utils/formatGmtTime"

export const BlogInfoStrip = ({postedOn, readingTime}: {postedOn: string, readingTime: number}) => {
  const {year, month, day} = formattedDate(postedOn);

    return (
        <div className="flex gap-4 w-full justify-between secondary blog-info-strip">
            <p className="font-extralight text-xs md:text-sm">
              <span className="posted-on">Posted On: </span>
              <span>{`${month} ${day}, ${year}`}</span>
            </p>
            <p className="font-extralight text-xs md:text-sm min-read">
              <span>{readingTime} min read</span>
            </p>
          </div>
    )
}