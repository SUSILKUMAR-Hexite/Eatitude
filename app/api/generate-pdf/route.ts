import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { getBrowser } from "lib/browser";

export async function POST(req: Request) {
  const data = await req.json();

  const filePath = path.join(process.cwd(), "templates/topSheet.html");

  let html = fs.readFileSync(filePath, "utf-8");

  const browser = await getBrowser();

  const page = await browser.newPage();

  await page.setViewport({
    width: 1200,
    height: 1600,
  });

  await page.setContent(html, { waitUntil: "networkidle0" });

//   await page.waitForSelector(".top-sheet");

  const pdf = await page.pdf({
    format: "A4",
    printBackground: true,
  });

  await browser.close();

  return new NextResponse(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
    },
  });
}
