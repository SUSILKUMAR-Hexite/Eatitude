import { pageMetadata } from "@/utils/pageMetadata";

export const PATH = "/blogs";
export const TITLE = "Restaurant & F&B Business Blog: Tips & Insights";
export const DESCRIPTION =
  "Practical advice for restaurant, café and cloud kitchen owners in India: menus, food cost, operations, licences and marketing, from Eatitude's F&B consultants.";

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
