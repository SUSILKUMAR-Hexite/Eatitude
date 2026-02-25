import puppeteer from "puppeteer";
import puppeteerCore from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export async function getBrowser() {

  if (process.env.NODE_ENV === "production") {

    return puppeteerCore.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true
    });

  }

  return puppeteer.launch({
    headless: true
  });
}