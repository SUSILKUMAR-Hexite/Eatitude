import { pageMetadata } from "@/utils/pageMetadata";

const PATH = "/thank-you";
const TITLE = "Thank You";
const DESCRIPTION =
  "Thank you for contacting Eatitude. Our team will get back to you shortly.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  noindex: true,
});

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
