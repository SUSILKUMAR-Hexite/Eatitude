import { pageMetadata } from "@/utils/pageMetadata";

export const BASE_URL = "services";

export const PATH = "/services";
export const TITLE = "Restaurant & Food Business Consulting Services";
export const DESCRIPTION =
  "Explore Eatitude's restaurant, café, QSR, cloud kitchen and hospitality consulting services: menu, kitchen setup, operations, costing and marketing in India.";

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
  return <>{children}</>;
}
