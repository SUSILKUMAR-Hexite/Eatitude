import { Card } from "@/components";
import { redirect } from "next/navigation";
import AdminLogin from "./components/AdminLogin";
import { currentUser } from "@/lib/cms/auth";

export default async function Admin() {
  if (await currentUser()) redirect("/admin/dashboard");
  return (
    <section className="flex items-center justify-center min-h-svh overflow-hidden relative section-animate">
      <div className="light-ray"></div>
      <div className="bubble orange top-left opacity-40 blur-[2px] pointer-events-none"></div>
      <div className="bubble gray bottom-right opacity-40 blur-[2px] pointer-events-none"></div>
      <Card className="min-w-[300px] max-w-[400px] w-full flex flex-col gap-2 rounded-2xl py-6 px-6">
        <div className="form flex flex-col">
          <span className="block mb-4 category text-xl md:text-2xl tracking-wide font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent text-center">
            Login
          </span>
          <AdminLogin />
        </div>
      </Card>
    </section>
  );
}
