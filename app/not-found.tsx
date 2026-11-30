import { CTA } from "@components";
import { PageHero } from "@components/service";
import "./(site)/index.css";

export default function NotFound() {
  const CTAProps = {
    attributes: {
      content: '<a href="/"><span>Go to Home Page</span></a>',
    },
    className: "whitespace-nowrap",
  };

  return (
    <main className="flex min-h-svh min-w-[300px] flex-1 flex-col bg-bg text-text">
      <PageHero className="flex min-h-svh flex-col justify-center">
        <h1 className="page-title font-bold">404 Page Not Found</h1>
        <CTA {...CTAProps} />
      </PageHero>
    </main>
  );
}
