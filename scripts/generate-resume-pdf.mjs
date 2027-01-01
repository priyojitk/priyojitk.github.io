import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import puppeteer from "puppeteer-core";

const OUTPUT_PATH = resolve(process.cwd(), process.argv[2] || "public/resume.pdf");
const DEFAULT_PORT = 3199;
const TARGET_URL = process.env.RESUME_URL;

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    "Chrome/Chromium binary not found. Set CHROME_PATH or install google-chrome."
  );
}

async function isReachable(url) {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

async function waitForServer(url, timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await isReachable(url)) return;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function main() {
  const executablePath = findChrome();
  let serverProc = null;
  let browser = null;
  let url = TARGET_URL;

  try {
    if (!url) {
      const localDefault = "http://127.0.0.1:3000/resume";
      if (await isReachable(localDefault)) {
        url = localDefault;
      } else {
        url = `http://127.0.0.1:${DEFAULT_PORT}/resume`;
        console.log(`Starting temporary Next.js dev server on port ${DEFAULT_PORT}...`);
        serverProc = spawn("npx", ["next", "dev", "-p", String(DEFAULT_PORT)], {
          stdio: "ignore",
          detached: true,
        });
        await waitForServer(url);
      }
    }

    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    console.log(`Generating PDF via Puppeteer from ${url} -> ${OUTPUT_PATH}`);

    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.pdf({
      path: OUTPUT_PATH,
      format: "A4",
      printBackground: true,
      margin: {
        top: "0.4in",
        right: "0.4in",
        bottom: "0.4in",
        left: "0.4in",
      },
    });

    console.log(`Saved ${OUTPUT_PATH}`);
  } finally {
    if (browser) {
      await browser.close();
    }
    if (serverProc?.pid) {
      try {
        process.kill(-serverProc.pid, "SIGTERM");
      } catch {
        // Ignore if already exited
      }
    }
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
