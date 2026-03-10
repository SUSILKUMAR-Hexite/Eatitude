import { Card, Section, SectionLeading, MixedWords, CTA } from "@/components";
import Image from "next/image";

interface BlogInfoType {
  id: string;
  title: string;
  description: string;
  url: string;
  postedOn: string;
  timeToRead: number;
  link: string;
}

const Blog = ({ blogInfo }: { blogInfo: BlogInfoType }) => {
  const { title, description, url, postedOn, timeToRead, link } = blogInfo;

  return (
    <li className="max-w-72 blog-card relative">
      {/* <Card className="p-0.5 rounded-xl flex flex-col items-center relative">
        <figure className="w-full h-40 lg:h-44 rounded-tl-xl rounded-tr-xl relative overflow-hidden">
          <Image
            src={url}
            alt={`${title} blog's cover image`}
            className="w-full h-full object-cover"
            width={300}
            height={300}
          />
          <div className="absolute flex justify-between items-center bottom-0 w-full text-xs px-4 py-2 font-medium info-strip">
            <span className="flex items-center gap-1">{postedOn}</span>
            <span className="flex items-center gap-1">{`${timeToRead} Min Read`}</span>
          </div>
        </figure>
        <figcaption className="p-4">
          <a href={link}>
            <MixedWords
              className="font-semibold text-sm md:text-base leading-6"
              tag="h4"
            >
              <span className="gradient-bold">{title}</span>
            </MixedWords>
          </a>
          <p className="leading-6 text-xs md:text-sm font-light mt-2">
            {description}
          </p>
        </figcaption>
      </Card>
      <a href={link} className="bg-linear-to-br from-[#e5a178] to-[#a7653d] block absolute badge overflow-hidden" aria-label={`Navigate to ${title} blog`}><span className="w-full h-full block"/></a> */}
    </li>
  );
};

export const BlogsSection = () => {
  const blogInfos: BlogInfoType[] = [
    {
      id: "hyrsersg1",
      title:
        "Embracing Food Tech: How Innovations Are Shaping the Future of Dining",
      description:
        "The food and beverage industry is moving faster than ever, and food technology is one of the main reasons. From smart kitchen",
      url: "/blog-fork.jpg",
      postedOn: "May 1, 2025",
      timeToRead: 3,
      link: "#",
    },
    {
      id: "hyrsersg2",
      title:
        "Ghost Kitchens and Virtual Restaurants: The Future of Food Delivery in 2025",
      description:
        "The food industry is going through a major transformation, and one of the biggest shifts is happening behind the scenes",
      url: "/spagatti-blog.jpg",
      postedOn: "May 1, 2025",
      timeToRead: 3,
      link: "#",
    },
    {
      id: "hyrsersg3",
      title:
        "The Rise of AI in the Kitchen: Personalized Nutrition and Smart Cooking",
      description:
        "The food and beverage industry is changing faster than ever, and Artificial Intelligence (AI) is one of the main reasons",
      url: "/donut-blog.jpg",
      postedOn: "May 1, 2025",
      timeToRead: 3,
      link: "#",
    },
  ];

  return (
    <></>
    // <Section className="relative my-6 pt-16">
    //   <div className="light-ray" />
    //   <SectionLeading
    //     title={"Blogs"}
    //     subtitle={"Fresh Insights, Tasty Trends - Explore Our Blog!"}
    //   />
    //   <div>
    //     <ul className="my-6 w-full lg:my-10 flex flex-wrap gap-10 justify-center pr-5 md:pr-0">
    //       {blogInfos.map((blogInfo) => (
    //         <Blog key={blogInfo.id} blogInfo={blogInfo} />
    //       ))}
    //     </ul>
    //     <CTA className="ml-auto block w-fit">Read More</CTA>
    //   </div>
    // </Section>
  );
};
