import { pageMetadata } from "@/utils/pageMetadata";
import { JsonLd } from "@/components/JsonLd";
import { webPageSchema } from "@/utils/schema";

const PATH = "/about-us";
const TITLE = "About Us: Food & Beverage Consultants in Chennai";
const DESCRIPTION =
  "Meet Eatitude, a Chennai-based F&B consultancy founded by Chef Koushik S. We help restaurants, cafés and cloud kitchens build profitable, well-run businesses.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <JsonLd data={webPageSchema("AboutPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />
      {children}
    </>
  );
}
