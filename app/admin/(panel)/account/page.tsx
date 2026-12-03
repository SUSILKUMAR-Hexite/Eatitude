import { requireUser } from "@/lib/cms/auth";
import { PasswordForm } from "./PasswordForm";

export const metadata = { title: "My password · Eatitude Admin" };

export default async function Account() {
  const me = await requireUser();
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>My password</h1>
          <p>Signed in as {me.email}.</p>
        </div>
      </div>
      <PasswordForm />
    </>
  );
}
