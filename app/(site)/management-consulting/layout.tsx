import { pageMetadata } from "@/utils/pageMetadata";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/utils/schema";
import { SERVICES } from "@/utils/site";

const PATH = "/management-consulting";
const TITLE = "Restaurant Management Consulting Services";
const DESCRIPTION =
  "Management consulting for food and beverage businesses: operations, SOPs, financial controls and growth planning to make your restaurant run profitably.";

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
  const service = SERVICES.find((s) => s.path === PATH)!;
  return (
    <>
      <JsonLd data={serviceSchema({ ...service, description: DESCRIPTION })} />
      {children}
    </>
  );
}
