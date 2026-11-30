import { pageMetadata } from "@/utils/pageMetadata";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/utils/schema";
import { SERVICES } from "@/utils/site";

const PATH = "/services/restaurant-consulting";
const TITLE = "Restaurant Consulting Services in India";
const DESCRIPTION =
  "Restaurant consulting from concept to launch: menu engineering, kitchen workflow, food cost control, staffing and growth plans for Indian restaurants.";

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
