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
      signal: "双进程并发冷启动 + 跨进程交接",
      signalNote: "无头光标遮罩干扰截图、任务状态过期与多进程启动冲突",
      classify: "本地状态未及时刷新 + 缺少按端口隔离的启动协调",
      classifyNote: "多个浏览器任务同时拉起时容易互相踩踏和覆盖页签",
      owner: "按端口排队启动 + 实时读盘状态 + 无头关浮层",
      ownerNote: "补齐状态清理、帮助命令零启动守卫并锁定上游包零改动",
      decision: "127 条回归 + 3/3 双进程并发通过",
      limit: "16/16 真浏览器场景 · Chrome 158+ 下载验收全过",
      outcome: "上游 830,292B 程序包零改动，明确多任务隔离使用边界",
      reason: "跨进程交接与同窗页签保留已实测通过；同时如实标注：仅覆盖 Windows 与 Chromium 浏览器，多任务并行建议使用独立端口与配置目录，完整技术限制见仓库文档。",
      caption: "案例出自 ego-win 开源仓库（main c9eebc2 · CI #47760542611 · 127 条回归用例）",
      projectSlug: "ego-win",
      openLabel: "查看 ego-win 完整案例"
    },
    ascg: {
      signal: "超深嵌套配置 / 隐蔽凭据外传 / --max-tokens 误报",
      signalNote: "异常结构导致漏检、变体读取绕过规则与常规命令参数被误判高危",
      classify: "风险分级口径不统一 + 常规命令未从高危清单中区分",
      classifyNote: "把正常参数当成风险会造成大量告警疲劳，削弱安检可用性",
      owner: "统一拒判规则 + 补齐凭据外传反例 + 校准低中高危分级",
      ownerNote: "覆盖扩展包入口脚本检查，消除常规参数 --max-tokens 误报",
      decision: "124 条回归全绿 · 云端 CI 通过",
      limit: "51 文件隐私 0 泄漏 · 高危自扫退出 0",
      outcome: "明确区分人工预筛盘点（HIGH）与高置信阻断（CRITICAL）",
      reason: "静态命中不等于恶意定性：HIGH 级用于人工复核前的权限清单盘点，CRITICAL 聚焦高置信凭据外泄、下载执行与归档篡改；脚本检查深度仍在持续补强。",
      caption: "案例出自 ASCG 开源仓库（main 85aa837 · CI #47760542975 · 124 条回归用例）",
      projectSlug: "agent-supply-chain-guard",
      openLabel: "查看 ASCG 完整案例"
    },
    geoshield: {
      signal: "正常技术对比 / 常规网页注释 / 隐藏诱导文本",
      signalNote: "正常产品对比与深色主题页被误伤，单句假缺点能把软广分刷低",
      classify: "拦截短语过宽 + 缺陷扣分缺少上限 + 隐藏文本覆盖不全",
      classifyNote: "没有区分正常对比语境与隐藏引导，且登录空壳页触发假成功",
      owner: "收紧触发语境 + 限制假缺点扣分 + 补齐 7 类隐藏样式检查",
      ownerNote: "保护正常对比与深色主题，Pro 版对登录/404 空壳页严格拒判",
      decision: "开源 62 条 + Pro 101 条回归全绿",
      limit: "双版核心规则一致 · Agensi Pro v2.1.0 已上线",
      outcome: "本地规则定位第一道粗筛防线，深度暗广结合人工或模型复核",
      reason: "正常技术对比、良性保存提问与深色主题网页保持零误杀；强反爬或登录墙站点如实提示抓取失败；Pro v2.1.0 已在 Agensi 审核上架，正收集外部使用反馈。",
      caption: "案例出自 GeoShield 开源仓库（OSS a011d2c · CI #47760543350 · 开源 62 + Pro 101）",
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
            <th scope="col">业务与验收能力</th>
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
        <p>可在面试中查阅仓库、复跑用例与对照云端 CI 的 ${verified.length} 个公开开源项目。</p>
        <ul>${verified.map((project) => `<li>${escapeHtml(project.shortName)}：${escapeHtml(project.status)}</li>`).join("")}</ul>
      </article>
      <article class="ledger-column">
        <h3>正在持续完善</h3>
        <p>4 个公开开源项目均已通过云端双系统 CI，以下数据样本与外部反馈按计划推进。</p>
        <ul>${data.projects.map((project) => `<li>${escapeHtml(project.shortName)}：${escapeHtml(project.next)}</li>`).join("")}</ul>
      </article>
      <article class="ledger-column">
        <h3>公开边界</h3>
        <p>页面、在线看板与 1 页简历 PDF 保持统一口径，如实说明非科班定位与限制条件。</p>
        <ul>
          <li>分工边界：本人负责业务规则拆解、对抗用例设计与黑盒验收，代码实现借助 AI 辅助研发并经自动化回归验证</li>
          <li>4 个公开开源项目均附云端双系统 CI 记录（#47760543017 / #47760542912、#47760542611、#47760542975 / #47760542938、#47760543350）</li>
          <li>${active.length} 套本地工作流（XHS 内容引擎）属早期小样本试点，不做账号增长宣称；完整技术验证台账见 docs/EVIDENCE_REGISTER.md</li>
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
        <h3>交付与验收方式</h3>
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
      if (!elements.projectDialog.open && state.activeProject) closeProject();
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
