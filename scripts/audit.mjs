// Browser audit via Chrome DevTools Protocol (headless Chrome must be running on :9222).
// Usage: node scripts/audit.mjs [baseUrl]
import fs from "node:fs";
import path from "node:path";

const BASE = process.argv[2] || "http://localhost:3100";
const OUT = path.resolve(".audit");
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const targets = await (await fetch("http://127.0.0.1:9222/json")).json();
const page = targets.find((t) => t.type === "page");
if (!page) throw new Error("no page target");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  ws.onopen = res;
  ws.onerror = rej;
});

let id = 0;
const pending = new Map();
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const i = ++id;
    pending.set(i, resolve);
    ws.send(JSON.stringify({ id: i, method, params }));
  });

async function evaluate(expression) {
  const res = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (res.result?.exceptionDetails) throw new Error(JSON.stringify(res.result.exceptionDetails));
  return res.result?.result?.value;
}

async function goto(url, wait = 1200) {
  await send("Page.navigate", { url });
  await sleep(wait);
  for (let i = 0; i < 30; i++) {
    const ready = await evaluate("document.readyState");
    if (ready === "complete") break;
    await sleep(200);
  }
  await sleep(500);
}

async function viewport(width, height, mobile = false) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
  });
}

async function autoScroll() {
  await evaluate(`(async () => {
    const step = Math.max(300, window.innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 90));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise(r => setTimeout(r, 250));
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 250));
  })()`);
  await sleep(400);
}

async function shot(name, full = false) {
  let clip;
  if (full) {
    const metrics = await send("Page.getLayoutMetrics");
    const size = metrics.result?.cssContentSize || metrics.result?.contentSize;
    clip = { x: 0, y: 0, width: size.width, height: Math.min(size.height, 14000), scale: 1 };
  }
  const res = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: full,
    ...(clip ? { clip } : {}),
  });
  const data = res.result?.data;
  if (!data) throw new Error(`screenshot failed: ${name}`);
  fs.writeFileSync(path.join(OUT, `${name}.png`), Buffer.from(data, "base64"));
  console.log("shot", name);
}

async function click(selector, index = 0) {
  return evaluate(`(() => {
    const els = [...document.querySelectorAll(${JSON.stringify(selector)})];
    const el = els[${index}];
    if (!el) return false;
    el.click();
    return true;
  })()`);
}

async function setValue(selector, value, tag = "textarea") {
  return evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return false;
    const proto = ${tag === "input" ? "HTMLInputElement" : "HTMLTextAreaElement"}.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
    setter.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  })()`);
}

async function metrics(label) {
  const m = await evaluate(`({
    title: document.title,
    path: location.pathname + location.search,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    text: document.body.innerText.slice(0, 300)
  })`);
  console.log(label, JSON.stringify(m));
  return m;
}

await send("Page.enable");
await send("Runtime.enable");
// Stable screenshots: reveal transitions resolve instantly, charts render at final width.
await send("Emulation.setEmulatedMedia", {
  features: [{ name: "prefers-reduced-motion", value: "reduce" }],
});

const errors = [];
ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.method === "Runtime.exceptionThrown") {
    errors.push(msg.params?.exceptionDetails?.text || "exception");
  }
  if (msg.method === "Log.entryAdded" && msg.params?.entry?.level === "error") {
    errors.push(msg.params.entry.text);
  }
});
await send("Log.enable");

// ---------- overflow sweep ----------
const ROUTES = ["/", "/about", "/works", "/works/knowledge-graph", "/works/compliance", "/lab", "/honors", "/ask", "/contact", "/resume"];
for (const [w, h, mob] of [[1440, 950, false], [390, 844, true]]) {
  await viewport(w, h, mob);
  for (const route of ROUTES) {
    await goto(`${BASE}${route}`, 700);
    const m = await evaluate("({sw: document.documentElement.scrollWidth, iw: window.innerWidth, cw: document.documentElement.clientWidth})");
    if (m.sw > m.iw + 1) console.log(`OVERFLOW ${w}px ${route}`, JSON.stringify(m));
  }
}
console.log("overflow sweep done");

// ---------- desktop ----------
await viewport(1440, 950, false);
await goto(`${BASE}/`, 1800);
await metrics("home");
await shot("01-home");
await autoScroll();
await shot("01-home-full", true);

await goto(`${BASE}/about`, 1200);
await metrics("about");
await shot("02-about");
await autoScroll();
await shot("02-about-full", true);

await goto(`${BASE}/works`, 1200);
await shot("03-works");

await goto(`${BASE}/works/knowledge-graph`, 1500);
await metrics("kg");
await shot("04-kg");
await autoScroll();
await shot("04-kg-full", true);

await goto(`${BASE}/works/compliance`, 1500);
await evaluate("window.scrollTo(0, document.body.scrollHeight * 0.55)");
await sleep(1200);
await shot("05-compliance-charts");
await autoScroll();
await shot("05-compliance-full", true);

await goto(`${BASE}/lab`, 1200);
await click(".lab-toolbar .filter", 1);
await sleep(500);
await click(".lab-card__toggle", 0);
await sleep(500);
await shot("06-lab");
await autoScroll();
await shot("06-lab-full", true);

await goto(`${BASE}/honors`, 1200);
await shot("07-honors");
await evaluate("document.querySelector('.wall-tile .wall-tile__img')?.closest('.wall-tile')?.click()");
await sleep(700);
await shot("08-honors-modal");
await evaluate("document.querySelector('.honor-modal__close')?.click()");
await click(".honors-toolbar .toggle button", 1);
await sleep(500);
await shot("09-honors-timeline");

await goto(`${BASE}/ask`, 1200);
await click(".suggestion", 1);
await sleep(9000);
const chatState = await evaluate("({loading: !!document.querySelector('.composer .btn[disabled]'), msgs: document.querySelectorAll('.msg').length, text: document.querySelectorAll('.msg--ai').item(1)?.innerText.slice(0,160)})");
console.log("chat", JSON.stringify(chatState));
await shot("10-ask-chat");
await click(".mode-switch button", 1);
await sleep(400);
await click(".ask-panel__bar .arrow-link");
await sleep(400);
await click(".jd-form .btn");
await sleep(6000);
const jdState = await evaluate("({score: document.querySelector('.jd-score b')?.innerText, blocks: document.querySelectorAll('.jd-block').length})");
console.log("jd", JSON.stringify(jdState));
await shot("11-ask-jd");

await goto(`${BASE}/contact`, 1200);
await shot("12-contact");

await goto(`${BASE}/resume`, 1200);
await shot("13-resume");
await autoScroll();
await shot("13-resume-full", true);

// ---------- mobile ----------
await viewport(390, 844, true);
await goto(`${BASE}/`, 1500);
await metrics("mobile home");
await shot("20-m-home");
await autoScroll();
await shot("20-m-home-full", true);
await click(".nav__burger");
await sleep(500);
await shot("21-m-menu");
await click(".nav__burger");
await goto(`${BASE}/about`, 1000);
await shot("22-m-about");
await goto(`${BASE}/works/compliance`, 1200);
await shot("23-m-case");
await goto(`${BASE}/honors`, 1000);
await shot("24-m-honors");
await goto(`${BASE}/ask`, 1000);
await shot("25-m-ask");
await goto(`${BASE}/lab`, 1000);
await shot("26-m-lab");

console.log("console errors:", errors.slice(0, 10));
ws.close();
