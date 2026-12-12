import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const data = JSON.parse(await readFile(resolve(root, "data/portfolio.json"), "utf8"));
const html = await readFile(resolve(root, "index.html"), "utf8");
const css = await readFile(resolve(root, "styles.css"), "utf8");
const app = await readFile(resolve(root, "app.js"), "utf8");
const resumeHtml = await readFile(resolve(root, "docs/resume-source.html"), "utf8");
const resumeOpsHtml = await readFile(resolve(root, "docs/resume-ops.html"), "utf8");
const resumeJpItHtml = await readFile(resolve(root, "docs/resume-jp-it.html"), "utf8");
const resumeBulletsMd = await readFile(resolve(root, "docs/RESUME_BULLETS.md"), "utf8");
const renderVisualsJs = await readFile(resolve(root, "scripts/render-visuals.mjs"), "utf8");
const evidenceMd = await readFile(resolve(root, "docs/EVIDENCE_REGISTER.md"), "utf8");
const adbenchSnapshot = JSON.parse(await readFile(resolve(root, "adbench-zh/data/benchmark-snapshot.json"), "utf8"));

test("portfolio keeps 5 curated projects, a single featured project, unique slugs, and excludes all 7 retired slugs", () => {
  assert.equal(data.projects.length, 5);
  assert.equal(data.projects.filter((project) => project.featured).length, 1);
  assert.equal(new Set(data.projects.map((project) => project.slug)).size, data.projects.length);
  const retired = new Set([
    "copy-unslop",
    "job-apply-agent",
    "flowforge",
    "aigc-pipeline",
    "cs2-arb",
    "shuangxiugou",
    "agentgate"
  ]);
  for (const project of data.projects) {
    assert.ok(!retired.has(project.slug), `${project.slug} must stay retired from portfolio`);
  }
});

test("every project separates current proof from future work", () => {
  for (const project of data.projects) {
    assert.ok(project.status.length > 0, `${project.slug} has a status`);
    assert.ok(project.proof.length >= 3, `${project.slug} has evidence`);
    assert.ok(project.next.length >= 12, `${project.slug} has a concrete next step`);
    assert.ok(project.responsibilities.length >= 4, `${project.slug} shows ownership`);
  }
});

test("page has semantic navigation, accessible dialogs, and 4-repo Adversarial Boundary Atlas", () => {
  assert.match(html, /<main id="main-content">/);
  assert.match(html, /<nav[^>]+aria-label="主导航"/);
  assert.match(html, /<dialog class="project-dialog"/);
  assert.match(html, /aria-label="关闭项目详情"/);
  assert.match(html, /role="status" aria-live="polite"/);
  for (const tab of ["adbench", "ego", "ascg", "geoshield"]) {
    assert.match(html, new RegExp(`data-fault="${tab}"`));
  }
  assert.match(html, /data-atlas-open/);
  assert.match(html, /规则、测试与已知边界均可直接复核/);
});

test("zero stale strings, self-sabotaging pruning pitch, or retired Provider Guard references in public UI and resume HTML", () => {
  for (const [label, content] of [
    ["index.html", html],
    ["app.js", app],
    ["data/portfolio.json", JSON.stringify(data)],
    ["docs/resume-source.html", resumeHtml]
  ]) {
    assert.ok(!content.includes("正在作品集化"), `${label} must not contain stale 正在作品集化`);
    assert.ok(!content.includes("欢迎直接扔一段刁钻样本现场测"), `${label} must not contain arrogant closing heading`);
    assert.ok(!content.includes("Provider Guard"), `${label} must not reference retired Provider Guard`);
    assert.ok(!content.includes("agentgate"), `${label} must not reference retired agentgate`);
    assert.ok(!content.includes("清退 7 项"), `${label} must not lead public copy with self-sabotaging 清退 7 项 pitch`);
    assert.ok(!content.includes("淘汰 7 项"), `${label} must not lead public copy with self-sabotaging 淘汰 7 项 pitch`);
    assert.ok(!content.includes("Agensi 线上 v2.0"), `${label} must reflect live Agensi Pro v2.1.0 instead of stale v2.0`);
    assert.ok(!content.includes("待上传替换"), `${label} must not contain stale 待上传替换 after Agensi v2.1.0 launch`);
  }
});

test("motion is optional and small screens have a dedicated layout", () => {
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media \(max-width: 760px\)/);
});

test("hero proof strip reports the 4 verifiable open-source repo test counts without raw CI log noise", () => {
  assert.deepEqual(
    data.snapshot.metrics.map((item) => item.value),
    ["118", "127", "124", "62 + 101"]
  );
  assert.ok(!html.includes("62 / 101"), "index.html should use 62 + 101 instead of fraction-like 62 / 101");
  assert.ok(!JSON.stringify(data).includes("62 / 101"), "portfolio.json should use 62 + 101 instead of fraction-like 62 / 101");
  for (const metric of data.snapshot.metrics) {
    assert.ok(!metric.note.includes("CI #"), `hero proof strip note for ${metric.label} should keep raw CI Run IDs in audit layer`);
  }
});

test("hero SVG keeps Kimi and Qwen right-edge lanes separated and discloses mvp30-v1 boundary", () => {
  const kimiEnd = html.match(/Kimi:[\s\S]*?<circle cx="(\d+)" cy="(\d+)" r="5"/);
  const qwenStart = html.match(/Qwen:[\s\S]*?<circle cx="(\d+)" cy="(\d+)" r="4\.2"/);
  assert.ok(kimiEnd && qwenStart, "hero SVG must include Kimi and Qwen markers");
  const gap = Math.abs(Number(qwenStart[1]) - Number(kimiEnd[1]));
  assert.ok(gap >= 14, `Kimi and Qwen right-edge markers should be separated by >=14px, got ${gap}px`);
  assert.match(html, /class="plot-footnote"[\s\S]*mvp30-v1[\s\S]*v2-fair/);
});

test("all 3 resume HTML variants and public storefront stay concise, honest, non-programmer safe, and keep private contact hook", () => {
  const bannedPublicPersonaTerms = [
    "会造工具",
    "亲手用 TypeScript",
    "用 TypeScript、Python",
    "Python AST",
    "常量折叠",
    "反射别名",
    "污点分析",
    "ZIP Local",
    "Node 22 原生 WebSocket",
    "NTFS 原子锁",
    "DPAPI",
    "OOPIF",
    "mypy --strict",
    "ast.NodeVisitor",
    "商务口译",
    "代购",
    "HACG",
    "汉化组",
    "低中高低",
    "4 座"
  ];
  const bannedResumeOnlyTerms = [
    "主导",
    "结构化业务测试集",
    "Self-κ",
    "标 N/A",
    "待重跑",
    "无头剪贴板粘贴为开放限制",
    "本地模式定位粗筛",
    "仅 6 篇",
    "合规检 CLI",
    "2022-2023"
  ];
  const publicSurfaces = [
    ["index.html", html],
    ["app.js", app],
    ["data/portfolio.json", JSON.stringify(data)],
    ["docs/RESUME_BULLETS.md", resumeBulletsMd],
    ["scripts/render-visuals.mjs", renderVisualsJs]
  ];
  for (const [label, content] of publicSurfaces) {
    for (const term of bannedPublicPersonaTerms) {
      assert.ok(!content.includes(term), `${label} must not contain programmer-impersonation or typo term: ${term}`);
    }
  }
  for (const [label, content] of [
    ["docs/resume-source.html", resumeHtml],
    ["docs/resume-ops.html", resumeOpsHtml],
    ["docs/resume-jp-it.html", resumeJpItHtml]
  ]) {
    assert.ok(content.includes("<!-- CONTACT_PRIMARY -->"), `${label} must retain CONTACT_PRIMARY hook`);
    assert.ok(content.includes(".foot-note span { white-space: nowrap; }"), `${label} must keep single-line footer guard`);
    assert.ok(content.includes("https://hongrenw111-debug.github.io/adbench-zh"), `${label} must include clickable adbench-zh dashboard link`);
    for (const term of [...bannedPublicPersonaTerms, ...bannedResumeOnlyTerms]) {
      assert.ok(!content.includes(term), `${label} must not contain interview-trap, typo, or removed term: ${term}`);
    }
    for (const match of content.matchAll(/<li>([\s\S]*?)<\/li>/g)) {
      const plain = match[1].replace(/<[^>]+>/g, "").trim();
      assert.ok(plain.length <= 185, `${label} bullet too dense (${plain.length} chars): ${plain.slice(0, 40)}`);
    }
  }
  assert.ok(!resumeOpsHtml.includes("ego-win") && !resumeOpsHtml.includes("ASCG"), "ops variant should stay focused on marketing/AIGC ops");
});

test("adbench-zh case and embedded snapshot match dd7d93f metrics and honest boundaries", () => {
  const adbench = data.projects.find((project) => project.slug === "adbench-zh");
  assert.ok(adbench);
  assert.equal(adbench.demoUrl, "./adbench-zh/");
  assert.equal(adbenchSnapshot.meta.validGenerations, 359);
  assert.equal(adbenchSnapshot.badCases.length, 13);
  const blob = JSON.stringify(adbench);
  assert.match(blob, /dd7d93f/);
  assert.match(blob, /118\/118/);
  assert.match(blob, /302\/359/);
  assert.match(blob, /19\/50/);
  assert.match(blob, /N\/A/);
  assert.match(blob, /v2-fair/);
  assert.match(blob, /看板顶部数据口径披露栏/);
  assert.match(blob, /github\.com\/hongrenw111-debug\/adbench-zh/);
});

test("all 4 open-source repos carry live 2026-12-07 cloud CI Run IDs with zero 待推送 or raw prose leftovers", () => {
  const dataJson = JSON.stringify(data);
  const targets = [
    ["data/portfolio.json", dataJson],
    ["index.html", html],
    ["app.js", app],
    ["docs/EVIDENCE_REGISTER.md", evidenceMd]
  ];
  const ciRunIds = ["47760543017", "47760542611", "47760542975", "47760543350"];
  const extraRunIds = ["47760542912", "47760542938"];

  for (const [label, content] of targets) {
    assert.ok(!content.includes("待推送"), `${label} must not contain stale 待推送`);
    assert.ok(!content.includes("node_modules/package.json"), `${label} must not contain imprecise node_modules/package.json`);
    assert.ok(!content.includes("HEAD 重生"), `${label} must not contain typo HEAD 重生`);
    assert.ok(!content.includes("benign remember"), `${label} must not contain mixed-language benign remember`);
    assert.ok(!content.includes("#provenanceBanner"), `${label} must use natural Chinese 看板顶部数据口径披露栏`);
    for (const runId of ciRunIds) {
      assert.ok(content.includes(runId), `${label} must include live cloud CI Run ID ${runId}`);
    }
  }
  for (const [label, content] of [
    ["data/portfolio.json", dataJson],
    ["index.html", html],
    ["docs/EVIDENCE_REGISTER.md", evidenceMd]
  ]) {
    for (const runId of extraRunIds) {
      assert.ok(content.includes(runId), `${label} must include live workflow Run ID ${runId}`);
    }
  }
});

test("ego-win, ASCG, GeoShield, and XHS cases carry 2026-12-07 Wave-1 SHAs, test counts, and honest boundaries", () => {
  const ego = data.projects.find((project) => project.slug === "ego-win");
  const ascg = data.projects.find((project) => project.slug === "agent-supply-chain-guard");
  const geo = data.projects.find((project) => project.slug === "geo-shield");
  const xhs = data.projects.find((project) => project.slug === "xhs-content-engine");
  assert.ok(ego && ascg && geo && xhs);

  assert.equal(ego.demoUrl, "https://github.com/hongrenw111-debug/ego-win");
  assert.match(JSON.stringify(ego), /c9eebc2/);
  assert.match(JSON.stringify(ego), /127\/127/);
  assert.match(JSON.stringify(ego), /68\/69/);
  assert.match(JSON.stringify(ego), /Chrome 158\+/);

  assert.equal(ascg.demoUrl, "https://github.com/hongrenw111-debug/agent-supply-chain-guard");
  assert.match(JSON.stringify(ascg), /85aa837/);
  assert.match(JSON.stringify(ascg), /124\/124/);
  assert.match(JSON.stringify(ascg), /ASCG205/);
  assert.match(JSON.stringify(ascg), /--max-tokens/);

  assert.equal(geo.demoUrl, "https://github.com/hongrenw111-debug/geo-shield");
  assert.match(JSON.stringify(geo), /a011d2c/);
  assert.match(JSON.stringify(geo), /6162ce0/);
  assert.match(JSON.stringify(geo), /62\/62/);
  assert.match(JSON.stringify(geo), /101\/101/);
  assert.match(JSON.stringify(geo), /v2\.1\.0/);

  assert.equal(xhs.demoUrl, "");
  assert.match(JSON.stringify(xhs), /3f44883/);
  assert.match(JSON.stringify(xhs), /235\/235/);
  assert.match(JSON.stringify(xhs), /2160×2880/);
  assert.match(JSON.stringify(xhs), /6 篇/);
  assert.match(JSON.stringify(xhs), /warn/);
});

test("dynamic text is escaped before template rendering", () => {
  assert.match(app, /const escapeHtml/);
  assert.match(app, /escapeHtml\(project\.headline\)/);
  assert.match(app, /escapeHtml\(project\.demoUrl\)/);
});
