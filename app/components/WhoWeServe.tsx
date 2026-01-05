import clsx from "clsx";

export const WhoWeServe = ({
  marqueeData,
  hidden = false,
}: {
  marqueeData: any;
  hidden?: boolean;
}) => {
  return (
    <ul
      className="flex min-w-full justify-around"
      aria-label={hidden ? "hidden" : undefined}
    >
      {marqueeData.map(({ weServeFor }: { weServeFor: string}, index: number) => (
        <li key={`we-serve-for-${index}`}>
          <span>{weServeFor}</span>
        </li>
      ))}
    </ul>
  );
};

export const Marquee = ({
  marqueeData,
  isReverse = false,
}: {
  marqueeData: any;
  isReverse?: boolean;
}) => {
  return (
    <div
      className={clsx("flex w-full max-w-fit overflow-hidden marquee", { 'reverse': isReverse})}
    >
      <WhoWeServe marqueeData={marqueeData} />
      <WhoWeServe marqueeData={marqueeData} hidden={true} />
    </div>
  );
};