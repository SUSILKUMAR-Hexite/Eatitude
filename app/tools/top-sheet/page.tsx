import { TopSheet } from "./components/TopSheet";
import Head from "next/head";

export default async function Page() {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="flex justify-center overflow-hidden min-w-[300px] flex-1 relative bg-[#3b3b3b]">
        <TopSheet />
      </main>
    </>
  );
}
