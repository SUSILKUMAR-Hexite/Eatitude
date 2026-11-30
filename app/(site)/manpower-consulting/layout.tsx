import { pageMetadata } from "@/utils/pageMetadata";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/utils/schema";
import { SERVICES } from "@/utils/site";

const PATH = "/manpower-consulting";
const TITLE = "Restaurant Manpower & Staffing Consulting";
const DESCRIPTION =
  "Restaurant manpower and staffing support from Eatitude: find skilled chefs, kitchen crew and service staff to run your restaurant, café or cloud kitchen well.";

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
