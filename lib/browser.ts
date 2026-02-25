import puppeteer, { Browser } from "puppeteer-core";
import chromium from "@sparticuz/chromium";

let browser: Browser | null = null;

export async function getBrowser(): Promise<Browser> {
  if (browser) return browser;

  if (process.env.VERCEL) {
    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    });
  } else {
    const puppeteerLocal = await import("puppeteer");
    browser = await puppeteerLocal.default.launch();
  }

  browser.on("disconnected", () => {
    browser = null;
  });

  return browser;
}
