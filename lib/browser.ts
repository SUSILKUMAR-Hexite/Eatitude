import puppeteer from "puppeteer";
import puppeteerCore from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export async function getBrowser() {
  const isVercel = process.env.VERCEL === "1";

  if (isVercel) {
    return puppeteerCore.launch({
      args: [...chromium.args, "--no-sandbox", "--disable-setuid-sandbox"],
      executablePath: await chromium.executablePath(),
      headless: true,
      defaultViewport: {
        width: 1280,
        height: 1600,
      },
    });
  }

  return puppeteer.launch({
    headless: true,
  });
}
