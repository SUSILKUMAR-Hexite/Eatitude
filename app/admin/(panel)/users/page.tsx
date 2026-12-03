import { requireUser } from "@/lib/cms/auth";
import { query } from "@/lib/cms/db";
import { UsersEditor } from "./UsersEditor";

export const metadata = { title: "Users · Eatitude Admin" };

export default async function Users() {
  const me = await requireUser("admin");
  const users = await query<{ id: number; email: string; name: string; role: "admin" | "editor"; active: boolean; last_login: Date | null }>(
    "select id, email, name, role, active, last_login from cms_users order by role, email",
  );
  return (
    <>
      <div className="adm-head">
        <div>
          <h1>Users</h1>
          <p>
            <b>Admins</b> can do everything. <b>Editors</b> can edit pages, lists, blog, media and leads, but not settings or users.
          </p>
        </div>
      </div>
      <UsersEditor me={me.id} users={JSON.parse(JSON.stringify(users))} />
    </>
  );
}
