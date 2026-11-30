import { pageMetadata } from "@/utils/pageMetadata";

const PATH = "/career";
const TITLE = "Careers in Food & Beverage Consulting, Chennai";
const DESCRIPTION =
  "Join Eatitude's food and beverage consulting team in Chennai. Browse open roles for chefs, consultants and F&B professionals and apply online today.";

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
