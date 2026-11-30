import { pageMetadata } from "@/utils/pageMetadata";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/utils/schema";
import { SERVICES } from "@/utils/site";

const PATH = "/services/cloud-kitchen-consulting";
const TITLE = "Cloud Kitchen Consulting for Delivery Brands";
const DESCRIPTION =
  "Cloud kitchen consulting to build profitable delivery brands: menu engineering, kitchen workflow, aggregator optimisation and cost strategy from Eatitude.";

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
