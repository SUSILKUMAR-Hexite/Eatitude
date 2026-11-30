import { pageMetadata } from "@/utils/pageMetadata";

const PATH = "/terms-conditions";
const TITLE = "Terms & Conditions";
const DESCRIPTION =
  "The terms and conditions that govern your use of eatitude.com and of Eatitude's food and beverage consulting services, content and enquiry forms.";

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
