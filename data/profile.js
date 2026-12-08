/**
 * 个人空间内容配置 / Personal hub configuration
 *
 * 仅保留公开昵称、兴趣标签、开源入口与社交链接，不含真实姓名、学校、城市或个人邮箱。
 * Keeps only public alias, interests, open-source links, and social channels—no real name,
 * school, city, or personal email.
 *
 * 所有自然语言字段保留 { zh, en } 两个键；编号、技术名称与数值可共用字符串。
 * Keep both { zh, en } keys for prose; codes, tech names, and numbers can share strings.
 */
window.SITE_PROFILE = {
  meta: {
    siteTitle: { zh: "Ethan · 个人档案", en: "Ethan · Personal Terminal" },
    callsign: "PERSONAL ARCHIVE",
    version: "REV.2026.12",
    footerNote: { zh: "Ethan · 个人档案｜视觉致意《明日方舟》莱茵生命", en: "Ethan · Personal archive · Inspired by Arknights’ Rhine Lab" },
  },

  profile: {
    name: { zh: "Ethan", en: "Ethan" },
    handle: "@EthanTao",
    idCode: "NODE-042",
    role: { zh: "代码、机器人与数字设计", en: "Code, robotics & digital design" },
    affiliation: { zh: "PERSONAL TERMINAL // ONLINE", en: "PERSONAL TERMINAL // ONLINE" },
    location: { zh: "UTC+8", en: "UTC+8" },
    status: { zh: "在线 // 欢迎来访", en: "ONLINE // WELCOME" },
    clearance: "PUBLIC",
    bio: [
      {
        zh: "我喜欢研究机器如何看见世界，也喜欢拆开一个好用的工具，弄清它如何工作。这里收着我关注的话题、做过的小项目，以及可以找到我的地方。",
        en: "I enjoy exploring how machines see the world and taking useful tools apart to understand how they work. This archive collects my interests, side projects, and places to find me.",
      },
    ],
    keywords: [
      { zh: "人工智能", en: "AI" },
      { zh: "机器人", en: "Robotics" },
      { zh: "开源折腾", en: "Open Source" },
      { zh: "游戏与设计", en: "Games & Design" },
    ],
    telemetry: [
      { label: { zh: "代号", en: "ALIAS" }, value: "ETHAN" },
      { label: { zh: "状态", en: "STATUS" }, value: { zh: "冲浪中", en: "ONLINE" } },
      { label: { zh: "时区", en: "TIMEZONE" }, value: "UTC+8" },
      { label: { zh: "主题", en: "MODE" }, value: "RL-UI" },
    ],
    // 留空显示莱茵生命阵营徽标；如需头像可填入相对路径（如 ./avatar.jpg）
    // Leave empty for the Rhine Lab faction emblem, or set a relative path like ./avatar.jpg
    avatar: "",
  },

  // 兴趣与关注领域（accent 可选 orange、olive 或 teal）
  // Interests & topics (accent supports orange, olive, or teal)
  research: [
    {
      id: "INT-01",
      accent: "orange",
      code: "TOPIC // 01",
      title: { zh: "AI 与前沿工具", en: "AI & Frontier Tools" },
      description: {
        zh: "喜欢体验和折腾各种大模型、Agent 工作流与有趣的智能应用。",
        en: "Exploring LLMs, agent workflows, and fun intelligent tools.",
      },
      tags: [{ zh: "AI", en: "AI" }, { zh: "Agents", en: "Agents" }],
    },
    {
      id: "INT-02",
      accent: "teal",
      code: "TOPIC // 02",
      title: { zh: "视觉与智能硬件", en: "Vision & Embodied Tech" },
      description: {
        zh: "关注计算机视觉与机器人相关的酷炫技术与开源项目。",
        en: "Following cool open-source projects around computer vision and robotics.",
      },
      tags: [{ zh: "Vision", en: "Vision" }, { zh: "Robotics", en: "Robotics" }],
    },
    {
      id: "INT-03",
      accent: "olive",
      code: "TOPIC // 03",
      title: { zh: "设计与数字生活", en: "Design & Digital Craft" },
      description: {
        zh: "偏爱干净克制的工业科幻美学、游戏世界观与轻量网页创作。",
        en: "Drawn to clean industrial sci-fi aesthetics, game worldbuilding, and web tinkering.",
      },
      tags: [{ zh: "UI / Aesthetic", en: "UI / Aesthetic" }, { zh: "Side Projects", en: "Side Projects" }],
    },
  ],

  // 社交主页默认隐藏个人履历表；保持空数组即可不显示
  // Keep empty on a lightweight social hub to avoid exposing resume/CV details
  timeline: [],

  categories: [
    { id: "all", label: { zh: "全部", en: "ALL" } },
    { id: "web", label: { zh: "站点", en: "WEB" } },
    { id: "code", label: { zh: "代码", en: "CODE" } },
  ],

  projects: [
    {
      id: "PRJ-01",
      category: "web",
      year: "2026",
      status: "DEPLOYED",
      accent: "orange",
      title: { zh: "个人数字终端主页", en: "Personal Terminal Hub" },
      summary: {
        zh: "基于工业档案与终端美学搭建的纯静态中英双语个人社交名片，托管于 GitHub Pages。",
        en: "A static bilingual personal hub built with an industrial dossier & terminal aesthetic, hosted on GitHub Pages.",
      },
      objective: {
        zh: "用零构建依赖的方式打造轻量、耐看且可随时切换浅/深双模式的个人数字名片。",
        en: "Create a zero-dependency, lightweight personal landing page with instant light/dark mode and bilingual switching.",
      },
      highlights: [
        { zh: "可在白色档案和黑色终端之间切换，浏览器会记住偏好。", en: "Switch between a white dossier and black terminal. Your browser remembers the selected edition." },
        { zh: "所有公开文案集中在单一配置文件，随时可扩展社交链接。", en: "All public text lives in a single config file for easy link updates." },
      ],
      metrics: [
        { label: { zh: "部署方式", en: "Hosting" }, value: "GitHub Pages" },
        { label: { zh: "视觉模式", en: "Themes" }, value: "Light / Dark" },
      ],
      stack: ["HTML", "CSS Grid", "Vanilla JS"],
      links: {
        github: "https://github.com/EthanTao/EthanTao.github.io",
        demo: "https://ethantao.github.io/",
      },
    },
    {
      id: "PRJ-02",
      category: "code",
      year: "2026",
      status: "ACTIVE",
      accent: "teal",
      title: { zh: "GitHub 开源与实验仓库", en: "GitHub Repos & Experiments" },
      summary: {
        zh: "日常代码练习、工具收藏与随手折腾的小项目合集，欢迎来 GitHub 逛逛。",
        en: "A collection of everyday code experiments, useful bookmarks, and side tinkering on GitHub.",
      },
      objective: {
        zh: "记录平时的技术探索和有趣想法，通过公开仓库与其他开发者交流。",
        en: "Keep track of technical explorations and share ideas openly with other builders.",
      },
      highlights: [
        { zh: "持续整理日常尝试的新工具与开源项目。", en: "Curating new tools and open-source discoveries over time." },
        { zh: "欢迎 Star、Issue 或在 GitHub 互相关注交流。", en: "Feel free to star, open an issue, or follow on GitHub." },
      ],
      metrics: [
        { label: { zh: "主页账号", en: "Handle" }, value: "@EthanTao" },
        { label: { zh: "开放状态", en: "Visibility" }, value: "Public" },
      ],
      stack: ["GitHub", "Open Source", "Experiments"],
      links: {
        github: "https://github.com/EthanTao?tab=repositories",
      },
    },
  ],

  contact: {
    // 留空即可不在页面暴露个人邮箱；如日后想公开联系邮箱，填在此处即可自动显示
    // Leave empty to keep your email private; fill in later if you want a public contact email shown
    email: "",
    prompt: {
      zh: "欢迎通过下面的社交主页找到我、互相关注或交流想法。",
      en: "Feel free to find me, follow along, or say hi through the links below.",
    },
    channels: [
      { code: "CH-01", label: { zh: "GitHub", en: "GitHub" }, value: "@EthanTao", href: "https://github.com/EthanTao", external: true },
      { code: "CH-02", label: { zh: "代码仓库", en: "Repositories" }, value: "github.com/EthanTao", href: "https://github.com/EthanTao?tab=repositories", external: true },
      // 需要加其他公开社交平台（如 Bilibili、Steam、X、知乎）时，按下面格式取消注释并填上你的链接即可：
      // { code: "CH-03", label: { zh: "Bilibili", en: "Bilibili" }, value: "space.bilibili.com/...", href: "https://space.bilibili.com/你的UID", external: true },
      // { code: "CH-04", label: { zh: "X / Twitter", en: "X / Twitter" }, value: "@your_handle", href: "https://x.com/your_handle", external: true },
    ],
  },
};
