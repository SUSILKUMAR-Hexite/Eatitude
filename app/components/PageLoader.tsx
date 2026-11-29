/**
 * Branded loading state: an animated plate mark (the logo's orange ring)
 * over a skeleton of the page heading. Respects reduced motion (CSS).
 */
export const PageLoader = () => (
  <div className="container-x flex min-h-[80vh] flex-col justify-center gap-10 py-24" role="status" aria-live="polite">
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden>
      <circle cx="24" cy="24" r="20" fill="none" stroke="var(--color-line)" strokeWidth="2" />
      <circle
        className="loader-mark"
        cx="24"
        cy="24"
        r="20"
        fill="none"
        stroke="var(--color-brand)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="36 90"
      />
      <circle cx="24" cy="24" r="6" fill="var(--color-brand)" />
    </svg>
    <div className="flex max-w-3xl flex-col gap-4" aria-hidden>
      <div className="skeleton h-3 w-24" />
      <div className="skeleton h-12 w-full md:h-16" />
      <div className="skeleton h-12 w-4/5 md:h-16" />
      <div className="skeleton mt-4 h-4 w-3/5" />
    </div>
    <span className="sr-only">Loading</span>
  </div>
);
