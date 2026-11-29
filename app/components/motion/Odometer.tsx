import clsx from "clsx";

/**
 * Odometer-style number. The digits are drawn with CSS generated content
 * (aria-hidden), so the page text only contains the real value, which is
 * rendered once in an sr-only span by the caller. Each digit column rolls
 * to its value when it scrolls into view; the suffix fades in last.
 * Without JS (or with reduced motion) the final number is shown.
 */
export const Odometer = ({
  digits,
  suffix,
  className,
}: {
  digits: string;
  suffix?: string;
  className?: string;
}) => {
  const clean = digits.replace(/\D/g, "");
  if (!clean) return null;

  return (
    <span aria-hidden className={clsx("odo", className)} data-odometer="">
      {clean.split("").map((d, i) => (
        <span className="odo-col" key={i}>
          <span
            className="odo-strip"
            data-digit={Number(d) + 10}
            style={{ "--t": Number(d) + 10 } as React.CSSProperties}
          />
        </span>
      ))}
      {suffix ? <span className="odo-suffix" data-suffix="" data-content={suffix} /> : null}
    </span>
  );
};
