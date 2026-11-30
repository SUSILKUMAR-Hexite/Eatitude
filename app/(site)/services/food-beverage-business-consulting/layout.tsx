import { pageMetadata } from "@/utils/pageMetadata";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/utils/schema";
import { SERVICES } from "@/utils/site";

const PATH = "/services/food-beverage-business-consulting";
const TITLE = "F&B Business Consulting to Launch & Scale";
const DESCRIPTION =
  "Food and beverage business consulting to plan, launch and scale profitable food ventures, with expert strategy, operations and cost optimisation from Eatitude.";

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
