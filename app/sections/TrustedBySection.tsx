import { Section, SectionLeading, Card } from "@components";
import Image from "next/image";

interface TrustedByType {
  id: string;
  title: string;
  link: string;
  imageUrl: string;
}

const TrustedBy = ({ trustedBy }: { trustedBy: TrustedByType }) => {
  const { title, link, imageUrl } = trustedBy;

  return (
    <Card className="flex p-0.5 rounded-xl w-full md:w-fit overflow-hidden max-w-28 max-h-28 lg:max-w-40 lg:max-h-40">
      <a
        href={link}
        className="w-full h-full relative rounded-xl overflow-hidden"
      >
        <div className="absolute w-full h-full flex items-center justify-center p-2">
          <h4 className="font-bold text-sm md:text-base lg:text-lg text-center">
            {title}
          </h4>
        </div>
        <Image
          src={imageUrl}
          alt={`${title}'s Logo`}
          className="w-full h-full object-contain"
          width={300}
          height={300}
        />
      </a>
    </Card>
  );
};

export const TrustedBySection = () => {
  const trustedBy: TrustedByType[] = [
    { id: "fdgdfg1", title: "Anjappar", link: "#", imageUrl: "/anjapar.png" },
    {
      id: "fdgdfg2",
      title: "Sri Krishna Sweets",
      link: "#",
      imageUrl: "/sri-krishna-sweets.png",
    },
    { id: "fdgdfg3", title: "Bayleaf", link: "#", imageUrl: "/bayleaf.jpg" },
    { id: "fdgdfg4", title: "Samco", link: "#", imageUrl: "/samco.jpg" },
    {
      id: "fdgdfg5",
      title: "Bistro Vanilla",
      link: "#",
      imageUrl: "/bistro-vanilla.jpg",
    },
    {
      id: "fdgdfg6",
      title: "Hundreds Bistro",
      link: "#",
      imageUrl: "/hundreds-bistro.jpg",
    },
    { id: "fdgdfg7", title: "Madro", link: "#", imageUrl: "/madros.jpg" },
    {
      id: "fdgdfg8",
      title: "Madras Kafe",
      link: "#",
      imageUrl: "/madras-kafe.jpg",
    },
    {
      id: "fdgdfg9",
      title: "Rolys n Ryce",
      link: "#",
      imageUrl: "/rollsryce.png",
    },
  ];
  return (
    <Section className="my-6 pt-16 trusted-by">
      <div className="light-ray" />
      <SectionLeading title={"Trusted by Leaders from the F&B Industry!"} />
      <p className="text-center leading-6 md:leading-7 text-xs md:text-sm lg:text-base max-w-[600px]">
        Partnering with India's most loved F&B brands to transform culinary
        vision into profitable reality.
      </p>
      <div className="max-w-5xl my-6">
        <ul className="flex flex-wrap gap-2 lg:gap-4 justify-center">
          {trustedBy.map((by) => (
            <li key={by.id}>
              <TrustedBy trustedBy={by} />
            </li>
          ))}
          {/* <Card className="rounded-xl w-full md:w-fit overflow-hidden min-w-28 min-h-28 max-w-28 max-h-28 lg:min-w-40 lg:min-h-40 lg:max-w-40 lg:max-h-40 flex items-center justify-center p-2">
            <span className="text-xs md:text-sm lg:text-base text-center">Join our wall of love</span>
          </Card> */}
        </ul>
      </div>
    </Section>
  );
};
