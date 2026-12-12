import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import http from "node:http";
import { createServer as createNetServer } from "node:net";
import { tmpdir } from "node:os";
import { extname, normalize, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".pdf": "application/pdf"
};

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    process.env.LOCALAPPDATA ? resolve(process.env.LOCALAPPDATA, "Google\\Chrome\\Application\\chrome.exe") : "",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  throw new Error("未找到本机 Chrome 或 Edge 可执行文件");
}

function getFreePort() {
  return new Promise((resolvePort, reject) => {
    const srv = createNetServer();
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      srv.close(() => resolvePort(addr.port));
    });
    srv.on("error", reject);
  });
}

async function startStaticServer(port) {
  const server = http.createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url ?? "/", `http://127.0.0.1:${port}`);
      let rel = decodeURIComponent(reqUrl.pathname).replace(/^\/+/, "");
      if (!rel || rel.endsWith("/")) rel = `${rel}index.html`;
      const abs = resolve(root, normalize(rel));
      if (!abs.startsWith(root)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
      }
      let target = abs;
      const info = await stat(target);
      if (info.isDirectory()) target = resolve(target, "index.html");
      const data = await readFile(target);
      res.writeHead(200, { "Content-Type": mimeTypes[extname(target)] ?? "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end("Not Found");
    }
  });
  await new Promise((resolveListen) => server.listen(port, "127.0.0.1", resolveListen));
  return server;
}

function buildOgHtml() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; background: #eff3f8; color: #0f172a; font-family: "Microsoft YaHei UI", "PingFang SC", sans-serif; -webkit-font-smoothing: antialiased; }
  .frame { width: 1200px; height: 630px; padding: 34px 42px 32px; display: flex; flex-direction: column; justify-content: space-between; }
  .top { display: flex; align-items: flex-end; justify-content: space-between; padding-bottom: 16px; border-bottom: 2.5px solid #0f172a; }
  .kicker { display: inline-flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; color: #1d4ed8; margin-bottom: 6px; }
  .dot { width: 11px; height: 11px; border-radius: 3px; background: #2563eb; display: inline-block; }
  h1 { font-size: 46px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.05; }
  .sub { margin-top: 8px; font-size: 20px; font-weight: 700; color: #1e293b; }
  .meta { text-align: right; }
  .url { font-family: "Cascadia Mono", "Consolas", monospace; font-size: 16px; font-weight: 700; color: #1d4ed8; }
  .date { margin-top: 6px; font-size: 15px; font-weight: 600; color: #475569; }

  .cards { display: grid; grid-template-columns: 1.18fr 1.02fr; gap: 22px; flex: 1; margin-top: 20px; }
  .card { border-radius: 16px; padding: 24px 26px; display: flex; flex-direction: column; justify-content: space-between; }
  .card-white { background: #ffffff; border: 1px solid #dbe2ec; }
  .card-dark { background: #141d2e; color: #f8fafc; }

  .card-kicker { font-family: "Cascadia Mono", "Consolas", monospace; font-size: 14px; font-weight: 700; color: #2563eb; letter-spacing: 0.02em; }
  .card-dark .card-kicker { color: #93c5fd; }
  .card h2 { margin-top: 6px; font-size: 25px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.25; }
  .bar-legend { margin-top: 10px; font-family: "Cascadia Mono", "Consolas", monospace; font-size: 13.5px; font-weight: 600; color: #475569; }

  .rows { display: flex; flex-direction: column; gap: 15px; margin: 14px 0; }
  .row { display: grid; grid-template-columns: 94px 1fr 224px; align-items: center; gap: 14px; }
  .m-name { font-family: "Cascadia Mono", "Consolas", monospace; font-size: 17px; font-weight: 800; color: #0f172a; }
  .track { position: relative; height: 14px; border-radius: 999px; background: #e2e8f0; }
  .fill { height: 100%; border-radius: 999px; }
  .tick { position: absolute; top: -4px; bottom: -4px; width: 3px; margin-left: -1.5px; border-radius: 2px; background: #0f172a; box-shadow: 0 0 0 1.5px #ffffff; }
  .val { font-family: "Cascadia Mono", "Consolas", monospace; font-size: 16px; font-weight: 800; text-align: left; white-space: nowrap; }
  .val small { font-size: 14.5px; color: #334155; font-weight: 700; margin-right: 8px; }
  .c-blue { color: #1d4ed8; }
  .c-ok { color: #047857; }
  .c-muted { color: #475569; }
  .c-red { color: #dc2626; }

  .card-foot { padding-top: 12px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; font-size: 14.5px; font-weight: 600; color: #334155; }
  .card-dark .card-foot { border-top-color: rgba(226, 232, 240, 0.16); color: #e2e8f0; }

  .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 18px 0; }
  .stat { background: #1e293b; border: 1px solid rgba(148, 163, 184, 0.28); border-radius: 12px; padding: 16px 16px; }
  .stat b { display: block; font-family: "Cascadia Mono", "Consolas", monospace; font-size: 28px; font-weight: 800; color: #ffffff; line-height: 1.1; white-space: nowrap; }
  .stat span { display: block; margin-top: 8px; font-size: 15px; font-weight: 600; color: #e2e8f0; white-space: nowrap; }
</style>
</head>
<body>
  <div class="frame">
    <div class="top">
      <div>
        <div class="kicker"><span class="dot"></span>AI 运营 · AI 应用 · 证据型作品集</div>
        <h1>王宏仁</h1>
        <div class="sub">AI 运营与 AIGC 评测 · 5 项经黑盒反例复验的实证作品</div>
      </div>
      <div class="meta">
        <div class="url">hongrenw111-debug.github.io/career-portfolio</div>
        <div class="date">4 座公开开源仓库 · 云端双系统 CI 全绿 · 2026-12</div>
      </div>
    </div>

    <div class="cards">
      <div class="card card-white">
        <div>
          <div class="card-kicker">ADBENCH-ZH · 中文营销 AIGC 评测基准（mvp30-v1）</div>
          <h2>先校准评测尺子，再算清千篇有效成本</h2>
          <div class="bar-legend">条长 = 护栏后 L1 通过率（黑竖线 = 基线） · 右侧 = 通过率与成本变化</div>
        </div>
        <div class="rows">
          <div class="row">
            <div class="m-name">DeepSeek</div>
            <div class="track"><div class="fill" style="width:86.7%;background:#2563eb;"></div><div class="tick" style="left:46.7%;"></div></div>
            <div class="val c-blue"><small>47→87%</small>-46.8%</div>
          </div>
          <div class="row">
            <div class="m-name">GLM</div>
            <div class="track"><div class="fill" style="width:93.3%;background:#047857;"></div><div class="tick" style="left:56.7%;"></div></div>
            <div class="val c-ok"><small>57→93%</small>-8.6%</div>
          </div>
          <div class="row">
            <div class="m-name">Kimi</div>
            <div class="track"><div class="fill" style="width:100%;background:#64748b;"></div><div class="tick" style="left:93.3%;"></div></div>
            <div class="val c-muted"><small>93→100%</small>+5.5%</div>
          </div>
          <div class="row">
            <div class="m-name">Qwen</div>
            <div class="track"><div class="fill" style="width:100%;background:#dc2626;"></div><div class="tick" style="left:calc(100% - 1.5px);"></div></div>
            <div class="val c-red"><small>100%不变</small>+58.2% CoT</div>
          </div>
        </div>
        <div class="card-foot">
          <span>30 条对抗 Brief · 359/360 采样</span>
          <span>事实误杀 14→1（-92.9%）</span>
        </div>
      </div>

      <div class="card card-dark">
        <div>
          <div class="card-kicker">4 OPEN-SOURCE REPOS · VERIFIED CI</div>
          <h2>评测、风控与 Agent 工程能力</h2>
        </div>
        <div class="stats">
          <div class="stat"><b>118/118</b><span>adbench-zh Vitest</span></div>
          <div class="stat"><b>127/127</b><span>ego-win · 16 真浏览器</span></div>
          <div class="stat"><b>124/124</b><span>ASCG AST 安全审计</span></div>
          <div class="stat"><b>62 + 101</b><span>GeoShield OSS + Pro</span></div>
        </div>
        <div class="card-foot">
          <span>GeoShield Pro v2.1.0 已上线</span>
          <span>在线看板 + 1 页简历</span>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

async function waitForDebugEndpoint(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((item) => item.type === "page" && item.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("等待 Chrome CDP 端口就绪超时");
}

async function connectCdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res, { once: true });
    ws.addEventListener("error", rej, { once: true });
  });
  let seq = 0;
  const pending = new Map();
  const runtimeErrors = [];
  const networkFailures = [];
  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rej(new Error(msg.error.message));
      else res(msg.result);
    }
    if (msg.method === "Runtime.exceptionThrown") runtimeErrors.push(msg.params.exceptionDetails.text);
    if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") runtimeErrors.push(msg.params.entry.text);
    if (msg.method === "Network.responseReceived" && msg.params.response.status >= 400) {
      networkFailures.push(`${msg.params.response.status} ${msg.params.response.url}`);
    }
  });
  const call = (method, params = {}) => new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evalJs = async (expression) => {
    const r = await call("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
    return r.result.value;
  };
  await call("Page.enable");
  await call("Runtime.enable");
  await call("Log.enable");
  await call("Network.enable");
  return { ws, call, evalJs, runtimeErrors, networkFailures };
}

const browserPath = findBrowser();
const httpPort = await getFreePort();
const cdpPort = await getFreePort();
const tempDir = await mkdtemp(resolve(tmpdir(), "portfolio-visuals-"));
const profileDir = resolve(tempDir, "chrome-profile");
const ogHtmlPath = resolve(tempDir, "og-cover.html");
await writeFile(ogHtmlPath, buildOgHtml(), "utf8");

const server = await startStaticServer(httpPort);
const chrome = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    `--user-data-dir=${profileDir}`,
    `--remote-debugging-port=${cdpPort}`,
    "--window-size=1440,900",
    "about:blank"
  ],
  { stdio: "ignore" }
);

try {
  const wsUrl = await waitForDebugEndpoint(cdpPort);
  const cdp = await connectCdp(wsUrl);

  async function capture(url, width, height, outRel, runChecks = false) {
    cdp.runtimeErrors.length = 0;
    cdp.networkFailures.length = 0;
    await cdp.call("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 760
    });
    await cdp.call("Page.navigate", { url });
    await new Promise((r) => setTimeout(r, 900));

    let audit = null;
    if (runChecks) {
      audit = await cdp.evalJs(`(async () => {
        const vw = document.documentElement.clientWidth;
        const sw = document.documentElement.scrollWidth;
        document.querySelector('[data-project-open="adbench-zh"]')?.click();
        await new Promise((r) => setTimeout(r, 40));
        const projectOpen = document.querySelector('[data-project-dialog]')?.open === true;
        document.querySelector('[data-dialog-close]')?.click();
        document.querySelector('[data-resume-trigger]')?.click();
        await new Promise((r) => setTimeout(r, 40));
        const resumeOpen = document.querySelector('[data-resume-dialog]')?.open === true;
        document.querySelector('[data-resume-close]')?.click();
        let atlasOk = true;
        for (const tab of ['ego', 'ascg', 'geoshield', 'adbench']) {
          document.querySelector('[data-fault="' + tab + '"]')?.click();
          if (!document.querySelector('[data-atlas-decision]')?.textContent) atlasOk = false;
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        return { vw, sw, overflow: sw > vw, projectOpen, resumeOpen, atlasOk };
      })()`);
      await new Promise((r) => setTimeout(r, 200));
    }

    const shot = await cdp.call("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false
    });
    const outPath = resolve(root, outRel);
    const buf = Buffer.from(shot.data, "base64");
    await writeFile(outPath, buf);
    return { outRel, bytes: buf.length, audit, runtimeErrors: [...cdp.runtimeErrors], networkFailures: [...cdp.networkFailures] };
  }

  const baseUrl = `http://127.0.0.1:${httpPort}/`;
  const results = [
    await capture(pathToFileURL(ogHtmlPath).href, 1200, 630, "assets/og-cover.png", false),
    await capture(baseUrl, 1440, 900, "artifacts/preview-desktop.png", true),
    await capture(baseUrl, 390, 844, "artifacts/preview-mobile.png", true)
  ];

  cdp.ws.close();
  process.stdout.write(`${JSON.stringify(results, null, 2)}\n`);

  const bad = results.filter(
    (r) => r.runtimeErrors.length > 0 || r.networkFailures.length > 0 || (r.audit && (r.audit.overflow || !r.audit.projectOpen || !r.audit.resumeOpen || !r.audit.atlasOk))
  );
  if (bad.length > 0) {
    process.stderr.write("真浏览器视觉与交互审计存在失败项。\n");
    process.exitCode = 1;
  }
} finally {
  chrome.kill();
  server.close();
  await new Promise((r) => setTimeout(r, 300));
  await rm(tempDir, { recursive: true, force: true }).catch(() => {});
}
