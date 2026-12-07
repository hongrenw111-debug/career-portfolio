(() => {
  "use strict";

  const state = {
    data: null,
    toastTimer: null,
    activeProject: null
  };

  const elements = {
    snapshotMetrics: document.querySelector("[data-snapshot-metrics]"),
    snapshotDate: document.querySelector("[data-snapshot-date]"),
    featured: document.querySelector("[data-featured-project]"),
    projectRegister: document.querySelector("[data-project-register]"),
    capabilityMatrix: document.querySelector("[data-capability-matrix]"),
    evidenceLedger: document.querySelector("[data-evidence-ledger]"),
    projectDialog: document.querySelector("[data-project-dialog]"),
    dialogContent: document.querySelector("[data-dialog-content]"),
    resumeDialog: document.querySelector("[data-resume-dialog]"),
    resumeContent: document.querySelector("[data-resume-content]"),
    toast: document.querySelector("[data-toast]")
  };

  const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const htmlList = (items) => items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  const atlasDefinitions = {
    adbench: {
      signal: "整盒5.9元 / 单瓶250ml / Emoji 插字",
      signalNote: "单位偷换与插字规避绕过宽松算术豁免",
      classify: "无单位数字比对 + 否定窗边界偏宽",
      classifyNote: "算术推导未校验计量单位且未做字符归一化",
      owner: "单位绑定算术 + 右锚定显式否定窗",
      ownerNote: "Emoji/空格归一化，同时放行「连用3周/空瓶2罐」",
      decision: "118/118 Vitest + 误杀 14→1",
      limit: "359 历史样本回扫 -92.9% · 快照字节一致",
      outcome: "L1 定位为纯函数粗筛硬门禁，并透明披露 v1 历史快照与 Token 归因",
      reason: "v2-fair 公平提示词已合入主干（0 次运行），看板顶部数据口径披露栏明确披露 mvp30-v1 历史批次、Claude 约 70% 本地代理输入开销及 Qwen 约 91% 隐藏 CoT 输出涨本；L3 19/50 盲测 Self-κ 如实标 N/A。",
      caption: "案例出自 adbench-zh 开源仓库（main dd7d93f · CI #47760543017 · 118/118 Vitest）",
      projectSlug: "adbench-zh",
      openLabel: "查看 adbench-zh 完整案例"
    },
    ego: {
      signal: "双进程并发冷启动 + 跨进程 handOff",
      signalNote: "无头光标遮罩污染快照、内存注册表陈旧与冷启动竞态",
      classify: "进程内缓存失步 + 缺少端口粒度启动锁",
      classifyNote: "多进程共用调试端口时注册表和浏览器拉起互相踩踏",
      owner: "端口启动锁 + 磁盘实时注册表 + 无头关浮层",
      ownerNote: "补齐 aria-hidden、CDP session detach 与 --help 零启动守卫",
      decision: "127/127 单测 + 3/3 双冷启动通过",
      limit: "16/16 真无头 Chromium · Chrome 158+ 下载全过",
      outcome: "830,292B 上游 SDK 逐字节零改动，明确多 Agent 隔离边界",
      reason: "跨进程 handOff 与同窗兄弟标签页保留已实测通过；同时如实标注：仅覆盖 Windows + Chromium、listProfiles() 返回 Default、recentTabTitles 为 []、headless 剪贴板粘贴为开放限制、多层嵌套 OOPIF 尚未扁平化，独立并行 Agent 建议使用隔离端口与 profile。",
      caption: "案例出自 ego-win 开源仓库（main c9eebc2 · CI #47760542611 · 127/127 单测）",
      projectSlug: "ego-win",
      openLabel: "查看 ego-win 完整案例"
    },
    ascg: {
      signal: "256 层深嵌套 JSON / 单键 getenv / --max-tokens",
      signalNote: "深层嵌套解析差异、多形态凭证外传与静态 CLI 参数误报",
      classify: "inventory 缺 fail-closed + 污点入口覆盖不全",
      classifyNote: "subprocess 白名单过宽且 MCP 规则未结构化区分参数名",
      owner: "统一 ASCG205 + AST 凭证污点扩展 + 结构化 MCP",
      ownerNote: "收紧 uv/timeout/git -c/find -exec 为 HIGH，覆盖 .vsix package.json 入口指向的 node_modules 代码",
      decision: "124/124 pytest + mypy --strict 0 错",
      limit: "51 文件 0 泄漏 · 自扫 --fail-on CRITICAL 退出 0",
      outcome: "区分人工预筛能力盘点（HIGH）与高置信阻断（CRITICAL）",
      reason: "静态命中不等于恶意定性：--fail-on HIGH 面向人工复核前能力盘点而非零误报 CI 闸门，--fail-on CRITICAL 聚焦高置信外泄、下载执行与归档篡改；Python 污点限于单文件过程间，JS/TS 与 Skill 规则深度仍弱于 Python。",
      caption: "案例出自 ASCG 开源仓库（main 85aa837 · CI #47760542975 · 124/124 pytest）",
      projectSlug: "agent-supply-chain-guard",
      openLabel: "查看 ASCG 完整案例"
    },
    geoshield: {
      signal: "正常技术对比 / main 注释 / 7 类 CSS 隐藏 + JSON-LD",
      signalNote: "正常 prefer 对比与含 main/email 注释误杀，且单句伪缺点可把软广分刷归零",
      classify: "无锚定短语 + 无词边界注释 + 无上限缺陷折减",
      classifyNote: "CSS 隐藏面未覆盖外部样式/深色主题与 JSON-LD，SEO 长 404 触发假成功",
      owner: "锚定指令 + \\bai\\b/\\bllm\\b + 有界缺陷折减 + 7 类 CSS 封堵",
      ownerNote: "保护正常对比与深色主题，Pro 对 >120 字 SEO 登录/404 空壳 fail-closed",
      decision: "OSS 62/62 + Pro 101/101 全绿",
      limit: "36/56 AST 边界 · 19/19 共享核 SHA-256 一致",
      outcome: "纯本地模式定位为第一道粗筛过滤器，深度暗广配合可选 LLM 语义审计",
      reason: "正常技术对比、良性 remember/记住/保存 与深色主题网页保持 INFO 0 零误杀；强反爬或登录墙站点如实返回抓取失败；Agensi 当前在线版本为 v2.0，经 101/101 复验的 v2.1 zip（194,460 B）已打包待上传替换 Agensi 线上 v2.0。",
      caption: "案例出自 GeoShield 开源仓库（OSS a011d2c · CI #47760543350 · 62/62 & Pro 101/101）",
      projectSlug: "geo-shield",
      openLabel: "查看 GeoShield 完整案例"
    }
  };

  function showToast(message) {
    window.clearTimeout(state.toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("is-visible");
    state.toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove("is-visible");
    }, 2200);
  }

  async function copyText(text, confirmation) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.append(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }
      showToast(confirmation);
    } catch {
      showToast("复制失败，请在摘要窗口中手动选择");
    }
  }

  function renderContacts(contacts) {
    if (!Array.isArray(contacts) || contacts.length === 0) return;
    const markup = contacts.map((contact) => `
      <a href="${escapeHtml(contact.href)}"${contact.href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>
        <span>${escapeHtml(contact.label)}</span>
        <strong>${escapeHtml(contact.value)}</strong>
      </a>
    `).join("");
    document.querySelectorAll("[data-contact-links]").forEach((element) => {
      element.innerHTML = markup;
    });
  }

  function renderSnapshot(snapshot) {
    elements.snapshotMetrics.innerHTML = snapshot.metrics.map((metric) => `
      <div>
        <dd>${escapeHtml(metric.value)}</dd>
        <dt>${escapeHtml(metric.label)}</dt>
        ${metric.note ? `<span class="proof-note">${escapeHtml(metric.note)}</span>` : ""}
      </div>
    `).join("");
    elements.snapshotDate.textContent = `${snapshot.date}，${snapshot.label}`;
  }

  function renderArchitecture(project) {
    return project.architecture.map((node) => `
      <li class="architecture-node">${escapeHtml(node)}</li>
    `).join("");
  }

  function renderFacts(project, dialog = false) {
    if (dialog) {
      return project.facts.map((fact) => `
        <div class="dialog-fact">
          <strong>${escapeHtml(fact.value)}</strong>
          <span>${escapeHtml(fact.label)}</span>
          <small>${escapeHtml(fact.note)}</small>
        </div>
      `).join("");
    }

    return project.facts.map((fact) => `
      <div class="fact">
        <strong>${escapeHtml(fact.value)}</strong>
        <span>${escapeHtml(fact.label)}（${escapeHtml(fact.note)}）</span>
      </div>
    `).join("");
  }

  function renderFeatured(project) {
    elements.featured.innerHTML = `
      <div class="featured-case-header">
        <p>${escapeHtml(project.domain)}</p>
        <strong>${escapeHtml(project.status)}</strong>
      </div>
      <div class="featured-case-body">
        <article class="featured-copy">
          <h3>${escapeHtml(project.headline)}</h3>
          <p>${escapeHtml(project.summary)}</p>
          <div class="case-decisions">
            <article>
              <strong>真实问题</strong>
              <p>${escapeHtml(project.problem)}</p>
            </article>
            <article>
              <strong>关键取舍</strong>
              <p>${escapeHtml(project.solution)}</p>
            </article>
          </div>
          <div class="project-actions">
            <button class="button button-secondary" type="button" data-project-open="${escapeHtml(project.slug)}">查看完整案例</button>
            <span>${escapeHtml(project.stack.slice(0, 3).join(" / "))}</span>
          </div>
        </article>
        <aside class="featured-system" aria-label="${escapeHtml(project.shortName)} 架构与事实">
          <div class="system-label">系统路径与已验证事实</div>
          <ol class="architecture-chain">${renderArchitecture(project)}</ol>
          <div class="fact-grid">${renderFacts(project)}</div>
        </aside>
      </div>
    `;
  }

  function renderProjectRegister(projects) {
    elements.projectRegister.innerHTML = projects.map((project) => `
      <article class="project-row" data-project-row="${escapeHtml(project.slug)}">
        <div class="project-row-top">
          <span class="project-row-domain">${escapeHtml(project.domain)}</span>
          <p class="project-row-status">${escapeHtml(project.status)}</p>
        </div>
        <div class="project-row-title">
          <h3>${escapeHtml(project.shortName)}</h3>
        </div>
        <p class="project-row-summary">${escapeHtml(project.headline)}</p>
        <div class="project-row-footer">
          <div class="project-row-tags">
            <span>${escapeHtml(project.stack.slice(0, 3).join(" / "))}</span>
          </div>
          <div class="project-row-actions">
            ${project.demoUrl ? `<a class="project-row-demo" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer">${project.demoUrl.includes("github.com/") ? "查看仓库" : project.demoUrl.startsWith("http") ? "打开演示" : "打开看板"}</a>` : ""}
            <button class="project-row-open" type="button" data-project-open="${escapeHtml(project.slug)}" aria-label="打开 ${escapeHtml(project.shortName)} 详情">查看</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderCapabilityMatrix(data) {
    const projects = data.projects;
    elements.capabilityMatrix.innerHTML = `
      <table class="capability-table">
        <thead>
          <tr>
            <th scope="col">工程与运营能力</th>
            ${projects.map((project) => `<th scope="col">${escapeHtml(project.shortName)}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${data.capabilities.map((capability) => `
            <tr>
              <th scope="row">${escapeHtml(capability.name)}</th>
              ${projects.map((project) => {
                const present = capability.projects.includes(project.slug);
                return `<td><span class="matrix-dot${present ? " is-present" : ""}" role="img" aria-label="${present ? "有对应证据" : "无主要证据"}"></span></td>`;
              }).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }

  function renderEvidenceLedger(data) {
    const verified = data.projects.filter((project) => project.statusType === "verified");
    const active = data.projects.filter((project) => project.statusType !== "verified");

    elements.evidenceLedger.innerHTML = `
      <article class="ledger-column">
        <h3>已经验证</h3>
        <p>可在面试中核查源码、复跑全量测试与对照二轮黑盒反例的 ${verified.length} 座公开开源仓库。</p>
        <ul>${verified.map((project) => `<li>${escapeHtml(project.shortName)}：${escapeHtml(project.status)}</li>`).join("")}</ul>
      </article>
      <article class="ledger-column">
        <h3>正在持续完善</h3>
        <p>4 座公开开源仓库 2026-12-07 二阶段修复均已通过云端双系统 CI，版本上架与二期采样按计划推进。</p>
        <ul>${data.projects.map((project) => `<li>${escapeHtml(project.shortName)}：${escapeHtml(project.next)}</li>`).join("")}</ul>
      </article>
      <article class="ledger-column">
        <h3>公开边界</h3>
        <p>只展示经得起复核的实测证据，不保留凑数原型，不暴露账号、密钥或个人原始数据。</p>
        <ul>
          <li>2026-12-07 累计清退 7 项实验原型与本地耦合脚本，清退明细记于证据登记表，不再作为能力背书</li>
          <li>4 座开源仓库二阶段修复均已通过云端双系统 CI 全绿（#47760543017 / #47760542912、#47760542611、#47760542975 / #47760542938、#47760543350）</li>
          <li>${active.length} 个本地未开源试点项目（XHS 内容引擎）明确标注 6 篇小样本与模拟 DOM 边界，不做增长宣称</li>
        </ul>
      </article>
    `;
  }

  function projectDialogMarkup(project) {
    const demoAction = project.demoUrl
      ? `<div class="dialog-demo"><a class="button button-primary" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.demoLabel || "查看在线交互看板")}</a></div>`
      : "";

    return `
      <header class="dialog-hero">
        <h2 id="project-dialog-title" tabindex="-1">${escapeHtml(project.name)}</h2>
        <p>${escapeHtml(project.headline)}</p>
        ${demoAction}
      </header>

      <div class="dialog-facts">${renderFacts(project, true)}</div>

      <section class="dialog-section">
        <h3>问题</h3>
        <p>${escapeHtml(project.problem)}</p>
      </section>
      <section class="dialog-section">
        <h3>方案</h3>
        <p>${escapeHtml(project.solution)}</p>
      </section>
      <section class="dialog-section">
        <h3>架构</h3>
        <ol class="architecture-chain">${renderArchitecture(project)}</ol>
      </section>
      <section class="dialog-section">
        <h3>负责内容</h3>
        <ul>${htmlList(project.responsibilities)}</ul>
      </section>
      <section class="dialog-section">
        <h3>验证证据</h3>
        <ul>${htmlList(project.proof)}</ul>
      </section>
      <section class="dialog-section">
        <h3>技术栈</h3>
        <ul class="stack-list">${htmlList(project.stack)}</ul>
      </section>
      <section class="dialog-section">
        <h3>下一步</h3>
        <p class="next-box">${escapeHtml(project.next)}</p>
      </section>
      <p class="dialog-scroll-end">已展示完整架构、验证证据与边界限制。</p>
    `;
  }

  function openProject(slug, updateUrl = true) {
    if (!state.data) return;
    const project = state.data.projects.find((candidate) => candidate.slug === slug);
    if (!project) return;

    state.activeProject = slug;
    elements.dialogContent.innerHTML = projectDialogMarkup(project);
    elements.projectDialog.showModal();
    elements.dialogContent.querySelector("#project-dialog-title")?.focus({ preventScroll: true });
    if (updateUrl) history.replaceState(null, "", `#project=${encodeURIComponent(slug)}`);
  }

  function closeProject(updateUrl = true) {
    if (elements.projectDialog.open) elements.projectDialog.close();
    state.activeProject = null;
    if (updateUrl && location.hash.startsWith("#project=")) {
      history.replaceState(null, "", `${location.pathname}${location.search}`);
    }
  }

  function resumeText() {
    const { profile, resume } = state.data;
    return [
      `${profile.name}（${resume.headline}）`,
      "",
      resume.intro,
      "",
      ...resume.bullets.map((bullet) => `• ${bullet}`)
    ].join("\n");
  }

  function renderResume() {
    const { resume } = state.data;
    elements.resumeContent.innerHTML = `
      <p class="resume-intro">${escapeHtml(resume.intro)}</p>
      <ol class="resume-bullets">${htmlList(resume.bullets)}</ol>
    `;
  }

  function openResume() {
    if (!state.data) return;
    renderResume();
    elements.resumeDialog.showModal();
  }

  function setupFailureAtlas() {
    const atlas = document.querySelector("[data-failure-atlas]");
    if (!atlas) return;

    const tabs = [...atlas.querySelectorAll("[data-fault]")];
    const fields = {
      signal: atlas.querySelector("[data-atlas-signal]"),
      signalNote: atlas.querySelector("[data-atlas-signal-note]"),
      classify: atlas.querySelector("[data-atlas-classify]"),
      classifyNote: atlas.querySelector("[data-atlas-classify-note]"),
      owner: atlas.querySelector("[data-atlas-owner]"),
      ownerNote: atlas.querySelector("[data-atlas-owner-note]"),
      decision: atlas.querySelector("[data-atlas-decision]"),
      limit: atlas.querySelector("[data-atlas-limit]"),
      outcome: atlas.querySelector("[data-atlas-outcome]"),
      reason: atlas.querySelector("[data-atlas-reason]"),
      caption: atlas.querySelector("[data-atlas-caption]")
    };
    const openBtn = atlas.querySelector("[data-atlas-open]");

    const activate = (fault) => {
      const definition = atlasDefinitions[fault];
      if (!definition) return;
      tabs.forEach((tab) => tab.setAttribute("aria-selected", String(tab.dataset.fault === fault)));
      Object.entries(fields).forEach(([key, element]) => {
        if (element) element.textContent = definition[key];
      });
      if (openBtn) {
        openBtn.dataset.projectOpen = definition.projectSlug;
        openBtn.textContent = definition.openLabel;
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab.dataset.fault));
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(index + direction + tabs.length) % tabs.length];
        next.focus();
        activate(next.dataset.fault);
      });
    });

    activate("adbench");
  }

  function bindInteractions() {
    document.addEventListener("click", (event) => {
      const projectTrigger = event.target.closest("[data-project-open]");
      if (projectTrigger) {
        openProject(projectTrigger.dataset.projectOpen);
        return;
      }

      const projectRow = event.target.closest("[data-project-row]");
      if (projectRow && !event.target.closest("button, a")) {
        openProject(projectRow.dataset.projectRow);
      }
    });

    document.querySelectorAll("[data-resume-trigger]").forEach((trigger) => {
      trigger.addEventListener("click", openResume);
    });

    document.querySelectorAll("[data-resume-close]").forEach((trigger) => {
      trigger.addEventListener("click", () => elements.resumeDialog.close());
    });

    document.querySelector("[data-dialog-close]").addEventListener("click", () => closeProject());
    document.querySelector("[data-copy-resume]").addEventListener("click", () => {
      copyText(resumeText(), "简历摘要已复制");
    });
    document.querySelector("[data-copy-summary]").addEventListener("click", () => {
      copyText(state.data.profile.summary, "个人摘要已复制");
    });

    elements.projectDialog.addEventListener("close", () => {
      if (state.activeProject) closeProject();
    });

    [elements.projectDialog, elements.resumeDialog].forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
          if (dialog === elements.projectDialog) closeProject();
          else dialog.close();
        }
      });
    });
  }

  function setupSectionTracking() {
    if (!("IntersectionObserver" in window)) return;
    const sections = ["work", "method", "evidence"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const links = new Map([...document.querySelectorAll(".site-nav a[href^='#']")]
      .map((link) => [link.getAttribute("href").slice(1), link]));

    const observer = new IntersectionObserver((entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active) return;
      links.forEach((link, id) => {
        if (id === active.target.id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-30% 0px -55%", threshold: [0, 0.25, 0.6] });

    sections.forEach((section) => observer.observe(section));
  }

  function handleInitialHash() {
    if (!location.hash.startsWith("#project=")) return;
    const slug = decodeURIComponent(location.hash.slice("#project=".length));
    openProject(slug, false);
  }

  function renderError(error) {
    const message = "作品集数据加载失败。请通过 npm run dev 启动本地服务器。";
    console.error(error);
    [elements.featured, elements.projectRegister, elements.capabilityMatrix, elements.evidenceLedger]
      .filter(Boolean)
      .forEach((element) => {
        element.innerHTML = `<div class="error-state" role="alert">${message}</div>`;
      });
  }

  async function init() {
    try {
      const response = await fetch("./data/portfolio.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`Portfolio data responded ${response.status}`);
      state.data = await response.json();

      renderSnapshot(state.data.snapshot);
      renderContacts(state.data.profile.contacts);
      const featured = state.data.projects.find((project) => project.featured);
      renderFeatured(featured);
      renderProjectRegister(state.data.projects.filter((project) => !project.featured));
      renderCapabilityMatrix(state.data);
      renderEvidenceLedger(state.data);
      bindInteractions();
      setupFailureAtlas();
      setupSectionTracking();
      handleInitialHash();
    } catch (error) {
      renderError(error);
    }
  }

  init();
})();
