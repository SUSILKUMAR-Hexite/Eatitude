import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium-min";

export async function getBrowser() {
  try {
    if(process.env.VERCEL){
        return await puppeteer.launch({
          args: chromium.args,
          executablePath: await chromium.executablePath(),
          headless: true,
        });
    }
    else{
        const puppeteerLocal = await import("puppeteer");

        return await puppeteerLocal.default.launch();
    }

  } catch (error) {
    console.error("Error extracting styles:", error);
    return new Response(JSON.stringify({ error: "Failed to extract styles." }), { status: 500 });
  }
}
