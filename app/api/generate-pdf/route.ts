export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import { getBrowser } from "lib/browser";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const filePath = path.join(process.cwd(), "templates/topSheet.html");
    const html = fs.readFileSync(filePath, "utf-8");

    const browser = await getBrowser();
    const page = await browser.newPage();

    await page.setViewport({
      width: 1200,
      height: 1600,
    });

    await page.setContent(html, { waitUntil: "domcontentloaded" });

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
      },
    });
  } catch (error) {
    console.error("Error extracting styles:", error);
    console.error("PDF generation error:", error);

    return new NextResponse(
      JSON.stringify({ error: "Failed to generate PDF" }),
      { status: 500 },
    );
  }
}
