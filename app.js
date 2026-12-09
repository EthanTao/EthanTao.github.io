(() => {
  "use strict";

  const site = window.SITE_PROFILE;
  if (!site) return;

  const { meta, profile, research, timeline, categories, projects, contact } = site;
  const byId = id => document.getElementById(id);
  const root = document.documentElement;
  const nav = byId("command-nav");
  const menuToggle = byId("menu-toggle");
  const languageToggle = byId("language-toggle");
  const themeToggle = byId("theme-toggle");
  const filters = byId("project-filters");
  const projectGrid = byId("project-grid");
  const dialog = byId("dossier-dialog");
  const closeDossier = byId("close-dossier");
  const copyFeedback = byId("copy-feedback");

  const state = {
    lang: readPreference("rl_lang") === "en" ? "en" : "zh",
    theme: readPreference("rl_theme") === "dark" ? "dark" : "light",
    activeCategory: "all",
    activeProjectId: null,
  };

  const copy = {
    skip: { zh: "跳到正文", en: "Skip to content" },
    navLabel: { zh: "站点索引", en: "Site index" },
    navProfile: { zh: "主页", en: "HOME" },
    navResearch: { zh: "兴趣", en: "INTERESTS" },
    navProjects: { zh: "空间", en: "SPACE" },
    navContact: { zh: "社交", en: "SOCIAL" },
    switchLanguage: { zh: "切换至英文 / Switch to English", en: "Switch to Chinese / 切换至中文" },
    terminalTheme: { zh: "黑色终端模式", en: "Black terminal mode" },
    openMenu: { zh: "打开导航", en: "Open navigation" },
    closeMenu: { zh: "关闭导航", en: "Close navigation" },
    profileLabel: { zh: "个人档案", en: "PROFILE" },
    viewArchive: { zh: "翻阅项目档案", en: "Browse projects" },
    getInTouch: { zh: "社交链接", en: "Social links" },
    handle: { zh: "账号", en: "HANDLE" },
    location: { zh: "时区", en: "TIMEZONE" },
    researchTitle: { zh: "兴趣索引", en: "Interests" },
    researchSubtitle: { zh: "日常关注 // 话题标签", en: "TOPICS // INTERESTS" },
    timelineTitle: { zh: "历程记录", en: "Milestones" },
    timelinePeriod: { zh: "时段", en: "PERIOD" },
    timelineEntry: { zh: "事件", en: "EVENT" },
    timelineNote: { zh: "记录", en: "RECORD" },
    projectsTitle: { zh: "项目档案", en: "Project files" },
    projectsSubtitle: { zh: "折腾记录 // 收藏", en: "TINKERING // LINKS" },
    filterLabel: { zh: "内容分类", en: "Categories" },
    emptyArchive: { zh: "该分类暂无条目。", en: "No entries in this category." },
    openDossier: { zh: "展开档案", en: "Open file" },
    close: { zh: "关闭", en: "Close" },
    closeDossier: { zh: "关闭详情卡片", en: "Close detail card" },
    objective: { zh: "简介", en: "OVERVIEW" },
    highlights: { zh: "亮点", en: "HIGHLIGHTS" },
    metrics: { zh: "信息", en: "INFO" },
    stack: { zh: "标签", en: "TAGS" },
    github: { zh: "GitHub", en: "GitHub" },
    paper: { zh: "链接", en: "Link" },
    demo: { zh: "访问", en: "Visit" },
    contactTitle: { zh: "通讯录", en: "Contact" },
    contactSubtitle: { zh: "互相关注 // 找到我", en: "CONNECT // ELSEWHERE" },
    copyEmail: { zh: "复制邮箱", en: "Copy email" },
    copied: { zh: "已复制", en: "COPIED" },
    copyFailed: { zh: "复制失败，请手动选中邮箱地址。", en: "Copy failed. Select the email address to copy it manually." },
    backToTop: { zh: "回到顶部", en: "Back to top" },
  };

  const statusLabels = {
    ACTIVE: { zh: "进行中", en: "ACTIVE" },
    DEPLOYED: { zh: "已部署", en: "DEPLOYED" },
    PLANNING: { zh: "实验设计", en: "EXPERIMENT DESIGN" },
    EXPERIENCE: { zh: "过往项目", en: "PAST PROJECT" },
    PUBLISHED: { zh: "已发布", en: "PUBLISHED" },
  };

  let dossierTrigger = null;
  let startedOnBackdrop = false;
  let copyResult = null;
  let copyTimer;

  function readPreference(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // The current session still works if storage is blocked, including on file://.
    }
  }

  function localize(value) {
    if (typeof value === "string" || typeof value === "number") return String(value);
    return value?.[state.lang] ?? value?.zh ?? value?.en ?? "";
  }

  function message(key) {
    return localize(copy[key]);
  }

  function node(tag, className = "", content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = localize(content);
    return element;
  }

  function safeHref(value) {
    if (typeof value !== "string") return null;
    const candidate = value.trim();
    if (candidate.startsWith("#")) return candidate;
    try {
      const url = new URL(candidate);
      return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  function link(content, href, className, external) {
    const validated = safeHref(href);
    if (!validated) return null;
    const anchor = node("a", className, content);
    anchor.href = validated;
    if (external && /^https?:/.test(validated)) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    return anchor;
  }

  function chips(items, monospace = false) {
    const list = node("ul", "chip-list");
    for (const item of items) list.append(node("li", monospace ? "chip mono" : "chip", item));
    return list;
  }

  function definition({ label, value }) {
    const group = node("div", "mono");
    group.append(node("dt", "", label), node("dd", "", value));
    return group;
  }

  function renderAvatar() {
    const visual = byId("personnel-visual");
    const emblem = byId("personnel-emblem");
    visual.replaceChildren(emblem.content.cloneNode(true));

    if (!profile.avatar?.trim()) return;
    let url;
    try {
      url = new URL(profile.avatar, document.baseURI);
    } catch {
      return;
    }
    const localFile = location.protocol === "file:" && url.protocol === "file:";
    if (!localFile && !["http:", "https:"].includes(url.protocol)) return;

    const image = node("img");
    image.alt = localize(profile.name);
    image.addEventListener("load", () => {
      image.alt = localize(profile.name);
      visual.replaceChildren(image);
    }, { once: true });
    image.src = url.href;
  }

  function renderProfile() {
    const fields = {
      callsign: meta.callsign,
      "owner-name": profile.name,
      "profile-name": profile.name,
      "profile-role": profile.role,
      "profile-affiliation": profile.affiliation,
      "personnel-id": profile.idCode,
      "personnel-clearance": profile.clearance,
      "personnel-handle": profile.handle,
      "personnel-location": profile.location,
      "footer-version": meta.version,
      "footer-note": meta.footerNote,
    };

    for (const [id, content] of Object.entries(fields)) byId(id).textContent = localize(content);
    byId("profile-bio").replaceChildren(...profile.bio.map(paragraph => node("p", "", paragraph)));
    byId("profile-keywords").replaceChildren(...chips(profile.keywords).children);
    byId("profile-telemetry").replaceChildren(...profile.telemetry.map(definition));
    const avatar = byId("personnel-visual").querySelector("img");
    if (avatar) avatar.alt = localize(profile.name);
  }

  function renderResearch() {
    const cards = research.map(domain => {
      const card = node("article", "record-card clipped");
      card.dataset.accent = domain.accent;
      const record = node("div", "record-meta mono");
      record.append(node("span", "", domain.id));
      card.append(record, node("h3", "", domain.title), node("p", "record-description", domain.description), chips(domain.tags));
      return card;
    });

    const rows = timeline.map(milestone => {
      const row = node("tr");
      const period = node("th", "mono", milestone.period);
      period.scope = "row";
      const event = node("td");
      event.append(node("strong", "", milestone.title), node("span", "timeline-org", milestone.org));
      row.append(period, event, node("td", "timeline-note", milestone.note));
      return row;
    });

    byId("research-grid").replaceChildren(...cards);
    const timelinePanel = byId("timeline-body").closest(".timeline");
    if (timelinePanel) timelinePanel.hidden = rows.length === 0;
    byId("timeline-body").replaceChildren(...rows);
  }

  function projectMetadata(project) {
    const status = node("span", "status-pill", localize(statusLabels[project.status]) || project.status);
    status.dataset.status = project.status;
    return [node("span", "", [project.id, project.year].filter(Boolean).join(" // ")), status];
  }

  function projectCard(project) {
    const card = node("article", "record-card clipped");
    card.dataset.accent = project.accent;
    const record = node("div", "record-meta mono");
    record.append(...projectMetadata(project));
    const open = node("button", "button open-dossier mono", message("openDossier"));
    open.type = "button";
    open.setAttribute("aria-haspopup", "dialog");
    open.setAttribute("aria-label", `${message("openDossier")} · ${localize(project.title)}`);
    open.addEventListener("click", () => openProject(project.id, open));
    card.append(record, node("h3", "", project.title), node("p", "record-description", project.summary), chips(project.stack, true), open);
    return card;
  }

  function renderProjects() {
    const { activeCategory } = state;
    const shown = activeCategory === "all" ? projects : projects.filter(project => project.category === activeCategory);
    projectGrid.replaceChildren(...shown.map(projectCard));
    if (shown.length === 0) projectGrid.append(node("p", "empty-archive panel", message("emptyArchive")));

    const count = String(shown.length).padStart(2, "0");
    const total = String(projects.length).padStart(2, "0");
    byId("project-count").textContent = state.lang === "zh" ? `${count} / ${total} 个项目` : `${count} / ${total} PROJECTS`;
    for (const button of filters.children) {
      button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
    }
  }

  function renderFilters() {
    const options = categories.map(category => {
      const button = node("button", "filter", category.label);
      button.type = "button";
      button.dataset.category = category.id;
      button.setAttribute("aria-controls", "project-grid");
      button.addEventListener("click", () => {
        if (state.activeCategory === category.id) return;
        state.activeCategory = category.id;
        renderProjects();
      });
      return button;
    });
    filters.replaceChildren(...options);
  }

  function renderContact() {
    byId("contact-prompt").textContent = localize(contact.prompt);
    const email = byId("contact-email");
    const copyRow = byId("copy-email").closest(".copy-row");
    const emailValue = typeof contact.email === "string" ? contact.email.trim() : "";

    if (emailValue) {
      email.hidden = false;
      if (copyRow) copyRow.hidden = false;
      email.textContent = emailValue;
      const href = safeHref(`mailto:${emailValue}`);
      if (href) email.href = href;
      else email.removeAttribute("href");
    } else {
      email.hidden = true;
      email.textContent = "";
      email.removeAttribute("href");
      if (copyRow) copyRow.hidden = true;
    }

    const channels = contact.channels.map(channel => {
      const item = node("li");
      const row = link(undefined, channel.href, "channel-row", channel.external) || node("div", "channel-row");
      row.append(node("span", "channel-code mono", channel.code), node("span", "channel-label", channel.label),
        node("span", "channel-value mono", channel.value));
      item.append(row);
      return item;
    });
    byId("channel-list").replaceChildren(...channels);
    renderCopyFeedback();
  }

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", message(open ? "closeMenu" : "openMenu"));
  }

  function renderLanguage() {
    root.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = localize(meta.siteTitle);
    for (const element of document.querySelectorAll("[data-i18n]")) {
      element.textContent = message(element.dataset.i18n);
    }
    for (const label of languageToggle.querySelectorAll("[data-choice]")) {
      label.classList.toggle("is-active", label.dataset.choice === state.lang);
    }
    languageToggle.setAttribute("aria-label", message("switchLanguage"));
    themeToggle.setAttribute("aria-label", message("terminalTheme"));
    applyTheme();
    nav.setAttribute("aria-label", message("navLabel"));
    filters.setAttribute("aria-label", message("filterLabel"));
    closeDossier.setAttribute("aria-label", message("closeDossier"));
    setMenu(nav.classList.contains("is-open"));
    renderProfile();
    renderResearch();
    renderFilters();
    renderProjects();
    renderContact();
  }

  function applyTheme() {
    const terminal = state.theme === "dark";
    root.setAttribute("data-theme", state.theme);
    themeToggle.setAttribute("aria-checked", String(terminal));
    byId("theme-label").textContent = state.lang === "zh"
      ? (terminal ? "黑色终端" : "白色档案")
      : (terminal ? "BLACK" : "WHITE");
  }

  function runClock() {
    const clock = byId("local-time");
    const zone = byId("local-zone");
    const two = value => String(value).padStart(2, "0");

    function tick() {
      const now = new Date();
      const time = [now.getHours(), now.getMinutes(), now.getSeconds()].map(two).join(":");
      const offset = -now.getTimezoneOffset();
      const absolute = Math.abs(offset);
      const minutes = absolute % 60;
      clock.dateTime = time;
      clock.textContent = time;
      zone.textContent = `UTC${offset < 0 ? "−" : "+"}${Math.floor(absolute / 60)}${minutes ? `:${two(minutes)}` : ""}`;
    }

    tick();
    window.setInterval(tick, 1000);
  }

  function markActiveSection() {
    const links = Array.from(nav.querySelectorAll("a"));
    const sections = links.map(anchor => byId(anchor.hash.slice(1)));
    const header = nav.closest("header");
    const footer = document.querySelector(".site-footer");
    let readingLine;
    let observer;

    function update() {
      let active = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine + 1) active = section;
      }
      if (window.scrollY > 0 && footer.getBoundingClientRect().bottom <= window.innerHeight + 2) {
        active = sections[sections.length - 1];
      }
      for (const anchor of links) {
        if (anchor.hash === `#${active.id}`) anchor.setAttribute("aria-current", "location");
        else anchor.removeAttribute("aria-current");
      }
    }

    function updateReadingLine() {
      readingLine = Math.min(window.innerHeight, Math.max(header.offsetHeight + 24, Math.round(window.innerHeight * .39)));
      if ("IntersectionObserver" in window) {
        observer?.disconnect();
        const bottomInset = window.innerHeight - readingLine;
        observer = new IntersectionObserver(update, { rootMargin: `0px 0px -${bottomInset}px 0px` });
        sections.forEach(section => observer.observe(section));
      }
      update();
    }

    if ("IntersectionObserver" in window) {
      const footerObserver = new IntersectionObserver(update, { threshold: 1 });
      footerObserver.observe(footer);
    } else {
      window.addEventListener("scroll", update, { passive: true });
    }
    window.addEventListener("resize", updateReadingLine);
    updateReadingLine();
  }

  function dossierBlock(label, content) {
    const section = node("section", "dossier-block");
    section.append(node("h3", "mono", message(label)), content);
    return section;
  }

  function openProject(id, trigger) {
    const project = projects.find(item => item.id === id);
    if (!project || state.activeProjectId !== null) return;
    state.activeProjectId = id;
    dossierTrigger = trigger;
    dialog.dataset.accent = project.accent;
    byId("dossier-meta").replaceChildren(...projectMetadata(project));
    byId("dossier-title").textContent = localize(project.title);

    const highlights = node("ul");
    highlights.append(...project.highlights.map(item => node("li", "", item)));
    const metrics = node("dl", "dossier-metrics");
    metrics.append(...project.metrics.map(definition));
    const links = node("div", "dossier-links");
    for (const key of ["github", "paper", "demo"]) {
      const item = link(message(key), project.links?.[key], "button", true);
      if (item) links.append(item);
    }
    const content = byId("dossier-content");
    content.replaceChildren(
      dossierBlock("objective", node("p", "", project.objective)),
      ...(project.highlights.length ? [dossierBlock("highlights", highlights)] : []),
      dossierBlock("metrics", metrics),
      dossierBlock("stack", chips(project.stack, true)),
    );
    if (links.childElementCount) content.append(links);

    dialog.showModal();
    document.body.classList.add("modal-open");
    dialog.querySelector(".dossier-body").scrollTop = 0;
    closeDossier.focus();
  }

  function renderCopyFeedback() {
    copyFeedback.textContent = copyResult ? message(copyResult === "success" ? "copied" : "copyFailed") : "";
    copyFeedback.dataset.result = copyResult || "";
  }

  function legacyCopy(value) {
    const previousFocus = document.activeElement;
    const buffer = node("textarea", "clipboard-buffer");
    buffer.value = value;
    buffer.readOnly = true;
    document.body.append(buffer);
    buffer.focus({ preventScroll: true });
    buffer.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      buffer.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }

  async function copyEmail() {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
        copied = true;
      }
    } catch {
      // Restricted contexts can still support copying from a selected text field.
    }
    if (!copied) copied = legacyCopy(contact.email);
    copyResult = copied ? "success" : "failure";
    renderCopyFeedback();
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyResult = null;
      renderCopyFeedback();
    }, copied ? 3200 : 6000);
  }

  languageToggle.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    savePreference("rl_lang", state.lang);
    renderLanguage();
  });

  themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    savePreference("rl_theme", state.theme);
    applyTheme();
  });

  menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") === "false"));
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !dialog.open && nav.classList.contains("is-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  window.matchMedia("(width < 860px)").addEventListener("change", event => {
    if (!event.matches) setMenu(false);
  });

  closeDossier.addEventListener("click", () => dialog.close());
  dialog.addEventListener("pointerdown", event => { startedOnBackdrop = event.target === dialog; });
  dialog.addEventListener("click", event => {
    if (event.target === dialog && startedOnBackdrop) dialog.close();
    startedOnBackdrop = false;
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    state.activeProjectId = null;
    if (dossierTrigger?.isConnected) dossierTrigger.focus({ preventScroll: true });
    dossierTrigger = null;
  });
  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const focusable = dialog.querySelectorAll("button, a[href]");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  byId("copy-email").addEventListener("click", copyEmail);
  applyTheme();
  renderAvatar();
  renderLanguage();
  runClock();
  markActiveSection();
})();
