// Legacy glass card. Kept only because /admin (out of scope for the redesign)
// still imports it; its styles live in app/admin-legacy.css.
export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return <div className={`card ${className}`}>{children}</div>;
};
