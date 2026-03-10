import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { userName, passWord } = await req.json();

  const res = await fetch(process.env.WP_GRAPHQL_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `
        mutation Login($userName: String!, $passWord: String!) {
            login(input: {
                username: $userName, 
                password: $passWord, 
            }
        ){
            authToken
        }
    }
      `,
      variables: {
        userName,
        passWord,
      },
    }),
  });

  const data = await res.json();

  const token = data?.data?.login?.authToken;

  if (!token) {
    return Response.json({ success: false });
  }

  const cookie = await cookies();

  cookie.set("admin_token", token, {
    httpOnly: true,
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return Response.json({ success: true });
}
