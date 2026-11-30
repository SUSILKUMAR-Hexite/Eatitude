import { pageMetadata } from "@/utils/pageMetadata";
import { JsonLd } from "@/components/JsonLd";
import { webPageSchema } from "@/utils/schema";

const PATH = "/contact";
const TITLE = "Contact Our Restaurant Consultants in Chennai";
const DESCRIPTION =
  "Talk to Eatitude's food and beverage consultants. Visit us in Uthandi, Chennai, call +91 96000 46043 or email tandav@eatitude.com to book a consultation.";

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
      <JsonLd data={webPageSchema("ContactPage", { name: TITLE, description: DESCRIPTION, path: PATH })} />
      {children}
    </>
  );
}
