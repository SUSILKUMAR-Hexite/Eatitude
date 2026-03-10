import { Card, Section, SectionLeading, MixedWords } from "@/components";

interface TestimonialInfoType {
  id: string;
  imageUrl: string;
  description: string;
  by: string;
}

const Testimonial = ({
  testimonialInfo,
}: {
  testimonialInfo: TestimonialInfoType;
}) => {
  const { description, imageUrl, by } = testimonialInfo;

  return (
    <>
      {/* <Card className="rounded-2xl p-5 lg:p-6 h-full">
        <p className="mt-2 md:mt-3 leading-6 md:leading-8 text-xs md:text-sm lg:text-base font-light card-text">
          {description}
        </p>
        <MixedWords
          className="font-bold text-xs md:text-sm lg:text-base text-right leading-8 md:leading-10 mt-1 md:mt-2 lg:mt-3"
          tag="h4"
        >
          <span className="gradient-bold">{by}</span>
        </MixedWords>
      </Card>
      <div className="badge flex items-center justify-center w-fit p-4">
        <div className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10"></div>
      </div> */}
    </>
  );
};

export const TestimonialsSection = () => {
  const testimonials: TestimonialInfoType[] = [
    {
      id: "dfgdfgdfghrt1",
      imageUrl: "",
      description:
        "Eatitude helped us launch our restaurant from scratch and made everything feel easy.",
      by: "-Ventakesh Bhat, CEO of Accord",
    },
    {
      id: "dfgdfgdfghrt2",
      imageUrl: "",
      description:
        "From menus to marketing, they made sure our food business stood out from day one.",
      by: "-Ventakesh Bhat, CEO of Accord",
    },
    {
      id: "dfgdfgdfghrt3",
      imageUrl: "",
      description:
        "Eatitude helped us launch our restaurant from scratch and made everything feel easy.",
      by: "-Ventakesh Bhat, CEO of Accord",
    },
    {
      id: "dfgdfgdfghrt4",
      imageUrl: "",
      description:
        "From menus to marketing, they made sure our food business stood out from day one.",
      by: "-Ventakesh Bhat, CEO of Accord",
    },
  ];

  return (
    <></>
    // <Section id="testimonials-section" className="relative max-w-5xl my-6">
    //   <div className="bubble orange top-left opacity-50" />
    //   <div className="bubble gray bottom-right opacity-50" />
    //   <SectionLeading
    //     title={"Testimonials"}
    //     subtitle={"Real Stories, Genuine Experiences from our Customers."}
    //   />
    //   <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(320px,0.8fr))] gap-12 md:gap-16 mt-8 md:mt-12 lg:mt-14 px-6 lg:px-10 justify-center">
    //     {testimonials.map((testimonial: TestimonialInfoType, index: number) => (
    //       <li key={testimonial.id} className={`with-hovering-badge ${ (index % 2 === 0) ? `top-left`: `top-right`} relative w-full max-w-[450px]`}>
    //           <Testimonial testimonialInfo={testimonial} />
    //     </li>
    //     ))}
    //   </ul>
    // </Section>
  );
};
