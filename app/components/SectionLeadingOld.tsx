export const SectionLeading = ({
  title,
  subtitle = "",
}: {
  title: string;
  subtitle?: string;
}) => {
  return (
    <div className="flex flex-col gap-3 md:gap-5">
      <h2 className="font-bold text-xl md:text-2xl lg:text-3xl leading-8 md:leading-10 text-center">{title}</h2>
      {subtitle && <p className="text-sm md:text-base lg:text-lg text-center font-extralight" dangerouslySetInnerHTML={{__html: subtitle}}/>}
    </div>
  );
};
