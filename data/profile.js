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
    { id: "all", label: { zh: "全部", en: "All" } },
    { id: "robotics", label: { zh: "机器人", en: "Robotics" } },
    { id: "research", label: { zh: "策略学习", en: "Policy learning" } },
    { id: "vision", label: { zh: "视觉", en: "Vision" } },
    { id: "web", label: { zh: "站点", en: "Web" } },
  ],

  projects: [
    {
      id: "RM65-XR",
      category: "robotics",
      year: "2026",
      status: "ACTIVE",
      accent: "teal",
      title: { zh: "RM65 机械臂 XR 遥操作", en: "XR teleoperation for the RM65" },
      summary: { zh: "用 PICO 手柄移动末端目标，让 MoveIt Servo 驱动仿真机械臂跟随。没有手柄时，也能用键盘在 MuJoCo 里测试同一套控制逻辑。", en: "I use a PICO controller to move a target pose and MoveIt Servo to make a simulated RM65 follow it. Keyboard input lets me test the same control loop in MuJoCo." },
      objective: { zh: "为插接示教搭建一套可以反复测试的遥操作系统。先在仿真中弄清楚手柄停下后，机械臂多久能跟到目标。", en: "Build a repeatable teleoperation setup for insertion demonstrations. The first question is how long the arm takes to reach the target after the operator stops moving." },
      highlights: [
        { zh: "桌面控制台提供无手柄仿真、PICO 仿真和真机连接入口。", en: "The desktop console provides keyboard simulation, PICO simulation, and a hardware connection menu." },
        { zh: "仓库已记录仿真跟踪测试中的响应滞后，可对照曲线继续排查。", en: "The repository documents tracking lag in simulation and includes response curves for further investigation." },
      ],
      metrics: [
        { label: { zh: "机械臂", en: "Arm" }, value: "RM65" },
        { label: { zh: "输入方式", en: "Input" }, value: "PICO / Keyboard" },
      ],
      stack: ["MoveIt Servo", "MuJoCo", "ROS"],
      links: { github: "https://github.com/EthanTao/vr-teleop-rm65" },
    },
    {
      id: "VLA-REC",
      category: "research",
      year: "2026",
      status: "PLANNING",
      accent: "olive",
      title: { zh: "让机器人从插接偏差中恢复", en: "Learning to recover from insertion errors" },
      summary: { zh: "检测枪偏离插口以后，策略能否借助腕部相机发现偏差、退回并重新对准？这是我正在设计的机器人学习实验。", en: "Can a policy use a wrist camera to notice a misaligned probe, back off, and line up for a second attempt? This is the experiment I’m designing." },
      objective: { zh: "研究人工纠正片段能否改善视觉–语言–动作模型（VLA）遇到插接偏差时的表现。", en: "Study whether human corrections help a vision-language-action (VLA) policy recover from a misaligned insertion." },
      highlights: [
        { zh: "计划采集成功示教，也保留偏离、人工接管和恢复的连续过程。", en: "I plan to collect successful demonstrations alongside sequences that capture a deviation, human intervention, and recovery." },
        { zh: "拟在不同基座位置比较两组策略：一组只用成功示教，另一组加入纠正片段。每次插接期间基座保持静止。", en: "I plan to compare a policy trained on successful demonstrations with one that also sees corrections, varying the base position between trials and keeping it fixed during each insertion." },
      ],
      metrics: [
        { label: { zh: "观测", en: "Observation" }, value: { zh: "腕部相机", en: "Wrist camera" } },
        { label: { zh: "任务", en: "Task" }, value: { zh: "单臂插接", en: "Single-arm insertion" } },
      ],
      stack: ["VLA", "Imitation Learning"],
      links: {  },
    },
    {
      id: "RM-VIS",
      category: "vision",
      year: "2026",
      status: "ACTIVE",
      accent: "teal",
      title: { zh: "RoboMaster 视觉离线评估", en: "Offline vision evaluation for RoboMaster" },
      summary: { zh: "在视觉组接触 YOLO 检测后，我开始梳理一个问题：调完一组参数，怎么判断它在同一段录像上真的更好？", en: "Working with YOLO in the vision team led me to a practical question: how can I tell whether a parameter change actually improves results on the same recording?" },
      objective: { zh: "为参数对照实验设计可重复的离线评估，先把录像、标注和评价指标对应起来。", en: "Design a repeatable offline comparison with a clear relationship between recordings, annotations, and evaluation metrics." },
      highlights: [
        { zh: "梳理视频回放与逐帧标注的区别，明确哪些检测指标需要人工真值。", en: "I’ve been working through the difference between video replay and frame-level annotation, including which metrics need ground truth." },
        { zh: "正在设计贝叶斯优化与随机搜索的对照实验，计划固定数据集和搜索预算。", en: "I’m designing a comparison of Bayesian optimization and random search with a fixed dataset and search budget." },
      ],
      metrics: [
        { label: { zh: "数据", en: "Data" }, value: { zh: "离线录像", en: "Recorded video" } },
        { label: { zh: "任务", en: "Task" }, value: { zh: "检测评估", en: "Detection evaluation" } },
      ],
      stack: ["YOLO", "OpenVINO", "Bayesian Optimization"],
      links: {  },
    },
    {
      id: "QUAD-SIM",
      category: "robotics",
      status: "EXPERIENCE",
      accent: "olive",
      title: { zh: "四足机器狗工业巡检仿真", en: "Quadruped simulation for industrial inspection" },
      summary: { zh: "我参与过一个面向工业巡检的四足机器狗仿真项目。它和机械臂插接构成了我接触机器人的两类场景：移动巡检与定点操作。", en: "I took part in a quadruped simulation project for industrial inspection. Alongside robotic insertion, it gave me experience with two different settings: mobile inspection and stationary manipulation." },
      objective: { zh: "在仿真环境中探索四足机器人在工业巡检场景里的应用。", en: "Explore the use of a quadruped robot for industrial inspection in simulation." },
      highlights: [],
      metrics: [
        { label: { zh: "平台", en: "Platform" }, value: { zh: "四足机器人", en: "Quadruped" } },
        { label: { zh: "场景", en: "Setting" }, value: { zh: "工业巡检仿真", en: "Simulated inspection" } },
      ],
      stack: [{ zh: "四足机器人", en: "Quadrupeds" }, { zh: "仿真", en: "Simulation" }],
      links: {  },
    },
    {
      id: "WEB-HUB",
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
