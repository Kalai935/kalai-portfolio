import puppeteer from "puppeteer-core";

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: "new",
  args: ["--window-size=1600,900", "--enable-unsafe-swiftshader"],
  defaultViewport: { width: 1600, height: 900 },
});

const page = await browser.newPage();
const logs = [];
page.on("console", (msg) => logs.push(`[${msg.type()}] ${msg.text()}`));
page.on("pageerror", (err) => logs.push(`[pageerror] ${err.message}`));

await page.goto("http://localhost:3000", { waitUntil: "networkidle2", timeout: 60000 });
// Let the preloader finish and animations settle
await new Promise((r) => setTimeout(r, 7000));
await page.screenshot({ path: "hero.png" });

// Diagnose the background layers
const diag = await page.evaluate(() => {
  const out = {};
  const canvas = document.querySelector("canvas");
  out.canvas = canvas
    ? { w: canvas.clientWidth, h: canvas.clientHeight, rect: JSON.stringify(canvas.getBoundingClientRect()) }
    : "NO CANVAS";
  out.videos = [...document.querySelectorAll("video")].map((v) => ({
    src: v.currentSrc.split("/").pop(),
    paused: v.paused,
    readyState: v.readyState,
    muted: v.muted,
    w: v.clientWidth,
    h: v.clientHeight,
    parentH: v.parentElement?.clientHeight,
    time: v.currentTime,
  }));
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    out.webgl = gl ? gl.getParameter(gl.RENDERER) : "webgl2 unavailable";
  } catch (e) {
    out.webgl = "error: " + e.message;
  }
  return out;
});

console.log(JSON.stringify(diag, null, 2));
console.log("--- console logs ---");
console.log(logs.join("\n"));

await browser.close();
