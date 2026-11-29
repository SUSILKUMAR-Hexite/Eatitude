import clsx from "clsx";

/**
 * Page section. Layout (container, grid, spacing) is chosen by each caller;
 * this only provides the semantic wrapper. `animate` is kept for backwards
 * compatibility and no longer does anything (reveals use <Reveal>/<Stagger>).
 */
export const Section = ({
  className,
  children,
  id,
  ...rest
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  animate?: boolean;
  "aria-labelledby"?: string;
}) => {
  const { animate: _animate, ...attrs } = rest;
  void _animate;
  return (
    <section className={clsx("relative w-full", className)} id={id} {...attrs}>
      {children}
    </section>
  );
};
