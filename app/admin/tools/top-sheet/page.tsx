import { TopSheet } from "./components/TopSheet";
import { tahomaFont } from "@/utils/fonts";

export default async function Page() {
  return (
    <section className={`w-full bg-[#3b3b3b] flex items-center justify-center ${tahomaFont.className}`}>
      <TopSheet />
    </section>
  );
}
