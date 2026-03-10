import { Card } from "@/components";
import AdminLogin from "./components/AdminLogin";

export default async function Admin() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <Card className="min-w-[300px] flex flex-col gap-2 rounded-2xl p-4">
        <div className="form flex flex-col">
          <span className="block mb-4 category text-lg md:text-xl tracking-wide font-extrabold bg-linear-to-b from-[#E96F24] to-[#E27735] bg-clip-text text-transparent text-center">
            Login
          </span>
          <AdminLogin/>
        </div>
      </Card>
    </div>
  );
}
