import { createHash } from "node:crypto";
import { readFile, readdir, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const requiredFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "data/portfolio.json",
  "adbench-zh/index.html",
  "adbench-zh/styles.css",
  "adbench-zh/app.js",
  "adbench-zh/data/benchmark-snapshot.json",
  "README.md",
  "PRODUCT.md",
  "docs/EVIDENCE_REGISTER.md",
  "docs/RESUME_BULLETS.md",
  "docs/resume-source.html",
  "docs/resume-ops.html",
  "docs/resume-jp-it.html",
  "assets/wang-hongren-resume.pdf"
];

const publicFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "data/portfolio.json",
  "adbench-zh/index.html",
  "adbench-zh/styles.css",
  "adbench-zh/app.js",
  "adbench-zh/data/benchmark-snapshot.json"
];
const failures = [];

async function mustExist(relativePath) {
  try {
    const info = await stat(resolve(root, relativePath));
    if (!info.isFile()) failures.push(`${relativePath} 不是文件`);
  } catch {
    failures.push(`缺少 ${relativePath}`);
  }
}

await Promise.all(requiredFiles.map(mustExist));

const html = await readFile(resolve(root, "index.html"), "utf8");
const localReferences = [...html.matchAll(/(?:src|href)="(\.\/[^"#?]+)"/g)].map((match) => match[1]);
await Promise.all(localReferences.map((reference) => {
  const clean = reference.replace(/^\.\//, "");
  return mustExist(clean.endsWith("/") ? `${clean}index.html` : clean);
}));

const data = JSON.parse(await readFile(resolve(root, "data/portfolio.json"), "utf8"));
if (!Array.isArray(data.projects) || data.projects.length !== 5) {
  failures.push("作品集必须包含 5 个核心项目");
}

const retiredSlugs = new Set([
  "copy-unslop",
  "job-apply-agent",
  "flowforge",
  "aigc-pipeline",
  "cs2-arb",
  "shuangxiugou",
  "agentgate"
]);
for (const project of data.projects ?? []) {
  if (retiredSlugs.has(project.slug)) {
    failures.push(`已清退项目 ${project.slug} 不得回流到 data/portfolio.json`);
  }
  if (typeof project.demoUrl === "string" && project.demoUrl.startsWith("./")) {
    const cleanRel = project.demoUrl.replace(/^\.\//, "").replace(/\/$/, "");
    const targetEntry = cleanRel.endsWith(".html") ? cleanRel : `${cleanRel}/index.html`;
    await mustExist(targetEntry);
  }
}

// 核验内置 adbench-zh 快照结构
try {
  const snapshot = JSON.parse(await readFile(resolve(root, "adbench-zh/data/benchmark-snapshot.json"), "utf8"));
  if (snapshot?.meta?.validGenerations !== 359) {
    failures.push(`adbench-zh 快照 validGenerations 异常：${snapshot?.meta?.validGenerations}`);
  }
  if (!Array.isArray(snapshot?.badCases) || snapshot.badCases.length !== 13) {
    failures.push(`adbench-zh 快照 badCases 数量应为 13，实际为 ${snapshot?.badCases?.length}`);
  }
} catch (error) {
  failures.push(`adbench-zh/data/benchmark-snapshot.json 解析失败：${error.message}`);
}

// 每个案例必须有对应的深度文档，且不得残留已退役案例文档
const caseStudySlugs = new Set(
  (await readdir(resolve(root, "docs/case-studies")))
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.replace(/\.md$/, ""))
);
const activeSlugs = new Set((data.projects ?? []).map((project) => project.slug));
for (const slug of activeSlugs) {
  if (!caseStudySlugs.has(slug)) {
    failures.push(`案例 ${slug} 缺少 docs/case-studies/${slug}.md`);
  }
}
for (const docSlug of caseStudySlugs) {
  if (!activeSlugs.has(docSlug)) {
    failures.push(`存在未在作品集中的冗余/已退役案例文档：docs/case-studies/${docSlug}.md`);
  }
}

const slugs = new Set();
for (const project of data.projects ?? []) {
  const required = ["slug", "name", "headline", "problem", "solution", "next"];
  for (const field of required) {
    if (!project[field]) failures.push(`${project.slug ?? "未知项目"} 缺少 ${field}`);
  }
  if (slugs.has(project.slug)) failures.push(`项目 slug 重复：${project.slug}`);
  slugs.add(project.slug);
  if (!Array.isArray(project.facts) || project.facts.length < 3) {
    failures.push(`${project.slug} 至少需要 3 条事实证据`);
  }
  if (!Array.isArray(project.proof) || project.proof.length < 3) {
    failures.push(`${project.slug} 至少需要 3 条验证说明`);
  }
}

const stalePublicChecks = [
  "index.html",
  "app.js",
  "data/portfolio.json",
  "README.md",
  "PRODUCT.md",
  "docs/RESUME_BULLETS.md",
  "docs/resume-source.html",
  "docs/resume-ops.html",
  "docs/resume-jp-it.html"
];
for (const relativePath of stalePublicChecks) {
  const content = await readFile(resolve(root, relativePath), "utf8");
  if (content.includes("正在作品集化")) {
    failures.push(`${relativePath} 包含过时文案「正在作品集化」`);
  }
}

const forbiddenContent = [
  { label: "Windows 本地绝对路径", pattern: /[A-Z]:\\Users\\/i },
  { label: "本地私有目录词（反代）", pattern: /反代/ },
  { label: "私有代理软件名（Clash）", pattern: /\bClash\b/i },
  { label: "私有本地网关端口", pattern: /\b(?:7896|8325|8317|8771)\b/ },
  { label: "Google API key", pattern: /AIza[0-9A-Za-z_-]{20,}/ },
  { label: "通用 secret/key 赋值", pattern: /(?:api[_-]?key|secret|token)\s*[:=]\s*["'][^"']{12,}["']/i },
  { label: "Cookie header", pattern: /cookie:\s*[^\n]{8,}/i },
  { label: "个人中国大陆手机号", pattern: /(?<!\d)1[3-9]\d{9}(?!\d)/ },
  { label: "个人 QQ 邮箱", pattern: /\b\d{5,12}@qq\.com\b/i },
  { label: "个人微信号字段", pattern: /(?:微信|wechat)\s*[:：]\s*[A-Za-z0-9_-]{5,}/i },
  { label: "占位文案", pattern: /\b(?:lorem ipsum|todo|fixme)\b/i }
];

// 精确 SHA-256 哈希防线：零明文泄露下拦截特定私密投递联系标识（手机号 / 微信号 / 私人 QQ 邮箱）
const forbiddenPrivateHashes = new Map([
  ["4034f376f483057528439a96f868b9cbd80d380ea7db1569f8b1f7a99290ec59", "个人私密手机号（哈希命中）"],
  ["d28035bc57b9c87381ec888aeb48fda9af442a6bf9b4e8030d8f1b513baca4e4", "个人私密微信号（哈希命中）"],
  ["aa7abcf11fffa2a2ee7c94e15c068d3a9a061fb2725a667471d72b708f0f570b", "个人私密 QQ 邮箱（哈希命中）"]
]);

const scanExtensions = new Set([".md", ".html", ".json", ".js", ".mjs", ".css"]);

async function collectTextFiles(relativeDir, out) {
  const entries = await readdir(resolve(root, relativeDir), { withFileTypes: true });
  for (const entry of entries) {
    const rel = `${relativeDir}/${entry.name}`;
    if (entry.isDirectory()) {
      await collectTextFiles(rel, out);
    } else if (entry.isFile()) {
      const dot = entry.name.lastIndexOf(".");
      if (dot >= 0 && scanExtensions.has(entry.name.slice(dot).toLowerCase())) {
        out.add(rel);
      }
    }
  }
}

const scanFiles = new Set([...publicFiles, "README.md", "PRODUCT.md"]);
await collectTextFiles("docs", scanFiles);

for (const relativePath of scanFiles) {
  const content = await readFile(resolve(root, relativePath), "utf8");
  for (const rule of forbiddenContent) {
    if (rule.pattern.test(content)) failures.push(`${relativePath} 命中禁止项：${rule.label}`);
  }
  const seenTokens = new Set();
  for (const match of content.matchAll(/[A-Za-z0-9_.+-]+(?:@[A-Za-z0-9.-]+)?/g)) {
    const token = match[0].toLowerCase();
    if (token.length < 8 || seenTokens.has(token)) continue;
    seenTokens.add(token);
    const digest = createHash("sha256").update(token).digest("hex");
    const hitLabel = forbiddenPrivateHashes.get(digest);
    if (hitLabel) failures.push(`${relativePath} 命中禁止项：${hitLabel}`);
  }
}

if (!html.includes('lang="zh-CN"')) failures.push("HTML 缺少中文语言声明");
if (!html.includes("skip-link")) failures.push("HTML 缺少键盘跳转链接");
if (!html.includes("data-project-dialog")) failures.push("HTML 缺少项目详情对话框");
if (!html.includes("data-atlas-open")) failures.push("HTML 缺少对抗边界图谱联动按钮");

if (failures.length > 0) {
  process.stderr.write(`验证失败（${failures.length}）：\n- ${failures.join("\n- ")}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(`验证通过：${requiredFiles.length} 个核心文件、${data.projects.length} 个项目、${localReferences.length} 个本地资源引用、${scanFiles.size} 个文本文件隐私扫描 0 违规。\n`);
}
