export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { getBrowser } from "lib/browser";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export async function POST(req: Request) {
  const data = await req.json();

  const filePath = path.join(process.cwd(), "templates/topSheet.html");

  let html = fs.readFileSync(filePath, "utf-8");

  let browser;

  try {
    if(process.env.VERCEL){
        browser = await puppeteer.launch({
          args: chromium.args,
          executablePath: await chromium.executablePath(),
          headless: true,
        });
    }
    else{
        const puppeteerLocal = await import("puppeteer");

        browser = await puppeteerLocal.default.launch();
    }

  } catch (error) {
    console.error("Error extracting styles:", error);
    return new Response(JSON.stringify({ error: "Failed to extract styles." }), { status: 500 });
  }

  const page = await browser.newPage();

  await page.setViewport({
    width: 1200,
    height: 1600,
  });

  await page.setContent(html, { waitUntil: "networkidle0" });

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
