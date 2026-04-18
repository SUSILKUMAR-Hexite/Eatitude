import { NextResponse } from "next/server";

export const runtime = "nodejs";

const END_POINT = process.env.BASE_URL || "";
const TURNSTILE_SECRET = process.env.TURNSTILE_SECRET || "";
const FORM_SECRET_KEY = process.env.FORM_SECRET_KEY || "";

export async function POST(req: Request) {
  const formData = await req.formData();

  const token = formData.get("token") as string;
  const FORM_ID = formData.get("formId") as string;
  const ID = formData.get("hash") as string;

  if (!token || !FORM_ID || !ID) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  // Verifying Turnstile token
  const verifyRes = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: TURNSTILE_SECRET,
        response: token,
      }),
    },
  );
  const verifyJson = await verifyRes.json();

  if (!verifyJson.success) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  formData.append("_wpcf7_unit_tag", ID);

  //   console.log(formData);

  const response = await fetch(
    `${END_POINT}/wp-json/contact-form-7/v1/contact-forms/${FORM_ID}/feedback`,
    {
      method: "POST",
      body: formData,
      headers: {
        "x-internal-secret": FORM_SECRET_KEY,
      },
    },
  );

  const data = await response.json();

  console.log("WP Response:", data);

  return NextResponse.json({
    success: data?.status === "mail_sent",
  });
}
