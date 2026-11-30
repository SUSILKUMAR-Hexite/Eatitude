import { pageMetadata } from "@/utils/pageMetadata";

const PATH = "/privacy-policy";
const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How Eatitude collects, uses and protects the personal information you share through eatitude.com, our contact and careers forms, and related communications.";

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
