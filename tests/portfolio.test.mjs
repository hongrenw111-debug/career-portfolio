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

test("portfolio keeps 6 curated projects, a single featured project, and unique slugs", () => {
  assert.equal(data.projects.length, 6);
  assert.equal(data.projects.filter((project) => project.featured).length, 1);
  assert.equal(new Set(data.projects.map((project) => project.slug)).size, data.projects.length);
  const retired = new Set(["copy-unslop", "job-apply-agent", "flowforge", "aigc-pipeline", "cs2-arb", "shuangxiugou"]);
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

test("page has semantic navigation and accessible dialogs", () => {
  assert.match(html, /<main id="main-content">/);
  assert.match(html, /<nav[^>]+aria-label="主导航"/);
  assert.match(html, /<dialog class="project-dialog"/);
  assert.match(html, /aria-label="关闭项目详情"/);
  assert.match(html, /role="status" aria-live="polite"/);
});

test("motion is optional and small screens have a dedicated layout", () => {
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media \(max-width: 760px\)/);
});

test("adbench-zh case includes live dashboard link and honest v1/v2-fair & 19/50 boundaries", () => {
  const adbench = data.projects.find((project) => project.slug === "adbench-zh");
  assert.ok(adbench);
  assert.equal(adbench.demoUrl, "./adbench-zh/");
  assert.match(adbench.proof.join(" "), /19\s*\/\s*50/);
  assert.match(adbench.proof.join(" "), /N\/A/);
  assert.match(adbench.proof.join(" "), /v2-fair/);
  assert.match(adbench.proof.join(" "), /github\.com\/hongrenw111-debug\/adbench-zh/);
});

test("geo-shield case links public GitHub repository and records local boundary", () => {
  const geo = data.projects.find((project) => project.slug === "geo-shield");
  assert.ok(geo);
  assert.equal(geo.demoUrl, "https://github.com/hongrenw111-debug/geo-shield");
  assert.match(geo.proof.join(" "), /56/);
  assert.match(geo.proof.join(" "), /MEDIUM/);
});

test("ego-win and ASCG cases link public GitHub repositories and record honest boundaries", () => {
  const ego = data.projects.find((project) => project.slug === "ego-win");
  const ascg = data.projects.find((project) => project.slug === "agent-supply-chain-guard");
  assert.ok(ego);
  assert.ok(ascg);
  assert.equal(ego.demoUrl, "https://github.com/hongrenw111-debug/ego-win");
  assert.equal(ascg.demoUrl, "https://github.com/hongrenw111-debug/agent-supply-chain-guard");
  assert.match(ego.proof.join(" "), /68\/69/);
  assert.match(ascg.proof.join(" "), /119\/119/);
});

test("dynamic text is escaped before template rendering", () => {
  assert.match(app, /const escapeHtml/);
  assert.match(app, /escapeHtml\(project\.headline\)/);
  assert.match(app, /escapeHtml\(project\.demoUrl\)/);
});
