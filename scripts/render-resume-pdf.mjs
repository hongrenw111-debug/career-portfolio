import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));

const VARIANTS = {
  public: {
    source: "docs/resume-source.html",
    publicOut: "assets/wang-hongren-resume.pdf",
    privateOut: "dist/wang-hongren-resume-private.pdf",
    defaultCity: "现居沈阳",
    minNamePt: 18.8,
    minBodyPt: 8.4
  },
  ops: {
    source: "docs/resume-ops.html",
    publicOut: "dist/wang-hongren-resume-ops.pdf",
    privateOut: "dist/wang-hongren-resume-ops-private.pdf",
    defaultCity: "现居沈阳",
    minNamePt: 19.2,
    minBodyPt: 8.5
  },
  "jp-it": {
    source: "docs/resume-jp-it.html",
    publicOut: "dist/wang-hongren-resume-jp-it.pdf",
    privateOut: "dist/wang-hongren-resume-jp-it-private.pdf",
    defaultCity: "现居沈阳（大连籍贯）",
    minNamePt: 18.8,
    minBodyPt: 8.4
  }
};

function parseArgs(argv) {
  const opts = {
    variant: "public",
    all: false,
    expectedPages: 1,
    privateMode: false,
    phone: process.env.RESUME_PHONE ?? "",
    wechat: process.env.RESUME_WECHAT ?? "",
    email: process.env.RESUME_EMAIL ?? "hongrenw111@gmail.com",
    city: process.env.RESUME_CITY ?? "",
    out: ""
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--all") opts.all = true;
    else if (arg === "--variant" && argv[i + 1]) opts.variant = argv[++i];
    else if (arg === "--pages" && argv[i + 1]) opts.expectedPages = Number.parseInt(argv[++i], 10);
    else if (arg === "--private") opts.privateMode = true;
    else if (arg === "--phone" && argv[i + 1]) opts.phone = argv[++i];
    else if (arg === "--wechat" && argv[i + 1]) opts.wechat = argv[++i];
    else if (arg === "--email" && argv[i + 1]) opts.email = argv[++i];
    else if (arg === "--city" && argv[i + 1]) opts.city = argv[++i];
    else if (arg === "--out" && argv[i + 1]) opts.out = argv[++i];
  }
  return opts;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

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
  throw new Error("未找到本机 Chrome 或 Edge 可执行文件，请设置 CHROME_PATH");
}

function inspectPdfWithPython(pdfPath) {
  const pyCode = [
    "import hashlib, json, pathlib, re, statistics, sys, pdfplumber",
    "p = pathlib.Path(sys.argv[1])",
    "raw = p.read_bytes()",
    "uris = sorted(set(m.decode('utf-8', 'ignore') for m in re.findall(rb'/URI\\s*\\(([^)]+)\\)', raw)))",
    "pdf = pdfplumber.open(str(p))",
    "pages = []",
    "orphans = []",
    "bad_glyphs = []",
    "footer_issues = []",
    "for idx, pg in enumerate(pdf.pages, 1):",
    "    txt = pg.extract_text() or ''",
    "    max_y = max((c['bottom'] for c in pg.chars), default=0)",
    "    fill = round(max_y / pg.height * 100, 1) if pg.height else 0",
    "    sizes = [round(c['size'], 2) for c in pg.chars if c.get('text', '').strip()]",
    "    name_size = round(max(sizes, default=0), 2)",
    "    body_size = round(statistics.median(sizes), 2) if sizes else 0",
    "    for ch in txt:",
    "        o = ord(ch)",
    "        if (0xFB00 <= o <= 0xFB06) or o == 0xFFFD or (0xE000 <= o <= 0xF8FF):",
    "            bad_glyphs.append(hex(o))",
    "    lines = [ln.strip() for ln in txt.splitlines() if ln.strip()]",
    "    for ln in lines:",
    "        compact = re.sub(r'\\s+', '', ln)",
    "        if len(compact) <= 5 and ln.endswith(('。', '）', '.', '；')):",
    "            orphans.append({'page': idx, 'line': ln, 'len': len(compact)})",
    "    if lines and ('career-' in lines[-2] if len(lines) >= 2 else False):",
    "        footer_issues.append(f'P{idx} 页脚网址折行：{lines[-2]} / {lines[-1]}')",
    "    if lines and '在线作品集' in lines[-2] if len(lines) >= 2 else False:",
    "        footer_issues.append(f'P{idx} 页脚折成多行：{lines[-2]} / {lines[-1]}')",
    "    pages.append({'page': idx, 'chars': len(pg.chars), 'fillPct': fill, 'lineCount': len(lines), 'namePt': name_size, 'bodyPt': body_size})",
    "print(json.dumps({'size': len(raw), 'sha256': hashlib.sha256(raw).hexdigest()[:16], 'pageCount': len(pdf.pages), 'uriCount': len(uris), 'badGlyphs': bad_glyphs, 'orphans': orphans, 'footerIssues': footer_issues, 'pages': pages}, ensure_ascii=False))"
  ].join("\n");
  const out = execFileSync("py", ["-c", pyCode, pdfPath], { encoding: "utf8" });
  return JSON.parse(out.trim());
}

async function renderOne(browser, variantKey, opts) {
  const spec = VARIANTS[variantKey];
  if (!spec) {
    throw new Error(`未知简历版本 ${variantKey}，可选：${Object.keys(VARIANTS).join(", ")}`);
  }
  const sourceHtmlPath = resolve(root, spec.source);
  let html = await readFile(sourceHtmlPath, "utf8");
  const outPath = opts.out && !opts.all
    ? resolve(root, opts.out)
    : resolve(root, opts.privateMode ? spec.privateOut : spec.publicOut);

  if (opts.privateMode) {
    if (!opts.phone && !opts.wechat) {
      throw new Error("私密投递模式至少需要 --phone / RESUME_PHONE 或 --wechat / RESUME_WECHAT");
    }
    const contactParts = [];
    if (opts.phone) contactParts.push(`手机 <b>${escapeHtml(opts.phone)}</b>`);
    if (opts.wechat) contactParts.push(`微信 <b>${escapeHtml(opts.wechat)}</b>`);
    const resolvedCity = opts.city || spec.defaultCity;
    const privateBlock = [
      "<!-- CONTACT_PRIMARY -->",
      `      <div>${contactParts.join(" · ")}</div>`,
      `      <div><a href="mailto:${escapeHtml(opts.email)}"><b>${escapeHtml(opts.email)}</b></a> · ${escapeHtml(resolvedCity)}</div>`,
      `      <div>作品集 <a class="link" href="https://hongrenw111-debug.github.io/career-portfolio">hongrenw111-debug.github.io/career-portfolio</a></div>`,
      "      <!-- /CONTACT_PRIMARY -->"
    ].join("\n");
    const replaced = html.replace(/<!-- CONTACT_PRIMARY -->[\s\S]*?<!-- \/CONTACT_PRIMARY -->/, privateBlock);
    if (replaced === html) {
      throw new Error(`未在 ${spec.source} 中找到 CONTACT_PRIMARY 占位块`);
    }
    html = replaced;
  }

  await mkdir(dirname(outPath), { recursive: true });
  const tempDir = await mkdtemp(resolve(tmpdir(), `resume-pdf-${variantKey}-`));
  const profileDir = resolve(tempDir, "chrome-profile");
  const htmlInputPath = resolve(tempDir, "resume.html");

  try {
    await writeFile(htmlInputPath, html, "utf8");
    execFileSync(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        `--user-data-dir=${profileDir}`,
        "--no-pdf-header-footer",
        `--print-to-pdf=${outPath}`,
        pathToFileURL(htmlInputPath).href
      ],
      { stdio: "pipe", timeout: 45000 }
    );

    const report = inspectPdfWithPython(outPath);
    const shaCheck = createHash("sha256").update(await readFile(outPath)).digest("hex").slice(0, 16);
    if (shaCheck !== report.sha256) throw new Error(`${variantKey} SHA-256 复验不一致`);

    const errors = [];
    if (report.pageCount !== opts.expectedPages) {
      errors.push(`${variantKey} PDF 页数应为 ${opts.expectedPages}，实际为 ${report.pageCount}`);
    }
    if (report.badGlyphs.length > 0) {
      errors.push(`${variantKey} 发现异常字形：${report.badGlyphs.join(", ")}`);
    }
    if (report.orphans.length > 0) {
      errors.push(`${variantKey} 发现短尾孤字行：${report.orphans.map((o) => `P${o.page} "${o.line}"`).join("；")}`);
    }
    if (report.footerIssues && report.footerIssues.length > 0) {
      errors.push(`${variantKey} 页脚折行异常：${report.footerIssues.join("；")}`);
    }
    const p1 = report.pages[0];
    if (p1 && (p1.namePt < spec.minNamePt || p1.bodyPt < spec.minBodyPt)) {
      errors.push(`${variantKey} 疑似触发整页缩放：姓名 ${p1.namePt}pt（阈值 >=${spec.minNamePt}pt），正文 ${p1.bodyPt}pt（阈值 >=${spec.minBodyPt}pt）`);
    }
    return { variant: variantKey, mode: opts.privateMode ? "private" : "public", outPath, ...report, errors };
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

const opts = parseArgs(process.argv.slice(2));
const browser = findBrowser();
const targets = opts.all ? Object.keys(VARIANTS) : [opts.variant];
const reports = [];
const allErrors = [];

for (const variantKey of targets) {
  const result = await renderOne(browser, variantKey, opts);
  reports.push(result);
  allErrors.push(...result.errors);
}

process.stdout.write(`${JSON.stringify(reports.length === 1 ? reports[0] : reports, null, 2)}\n`);
if (allErrors.length > 0) {
  process.stderr.write(`PDF 质检未通过：\n- ${allErrors.join("\n- ")}\n`);
  process.exitCode = 1;
}
