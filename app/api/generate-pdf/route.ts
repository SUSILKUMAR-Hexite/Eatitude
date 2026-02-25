export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { getBrowser } from "lib/browser";

const templatePath = path.join(process.cwd(), "templates/topSheet.html");
const templateHTML = fs.readFileSync(templatePath, "utf-8");

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const browser = await getBrowser();
    const page = await browser.newPage();

    await page.setViewport({
      width: 1200,
      height: 1600,
    });

    await page.setContent(templateHTML, { waitUntil: "domcontentloaded" });

    await page.evaluate(async () => {
      const images = Array.from(document.images);
      await Promise.all(
        images.map((img) => {
          if (img.complete) return;
          return new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = resolve;
          });
        }),
      );
    });

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    await page.close();

    return new NextResponse(Buffer.from(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline; filename=document.pdf",
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);

    return new NextResponse(
      JSON.stringify({ error: "Failed to generate PDF" }),
      { status: 500 },
    );
  }
}
