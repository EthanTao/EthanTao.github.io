# 个人主页 / Personal Terminal

这是一个可直接打开的中英双语个人社交名片与主页。首页采用《明日方舟》莱茵生命风格的黑白人员档案。右上角可切换白色档案与黑色终端。页面包含个人名片、兴趣标签、个人空间卡片与社交链接。浏览器会在允许使用本地存储时记住语言和主题。

## 1. 文件结构

```text
.
├── data/
│   └── profile.js    # 姓名、履历、项目、联系方式等双语内容
├── index.html         # 页面结构、导航和档案封面
├── styles.css        # 两套主题、排版和响应式样式
├── app.js            # 切换、筛选、弹窗、时钟与邮箱复制
└── README.md         # 本地预览与部署说明
```

页面直接运行 HTML、CSS 和原生 JavaScript。字体与图像均可离线使用。档案内容和交互均在本地运行。

## 2. 本地预览

直接双击 `index.html`。数据脚本和样式通过相对路径加载，可以在 `file://` 下使用。

需要通过 HTTP 检查页面时，在项目根目录运行以下命令，再打开 `http://localhost:8000/`。按 `Ctrl+C` 停止服务。

```sh
python -m http.server 8000
```

## 3. 替换为你的信息

用文本编辑器打开 `data/profile.js`，保留开头的 `window.SITE_PROFILE =`，修改对象内的内容。双语字段使用 `{ zh: "中文", en: "English" }`，编号、技术名称和数值可使用两种语言共用的字符串。

| 字段 | 修改内容 |
| --- | --- |
| `meta` | 更新浏览器页签标题、呼号、版本号和页脚说明。 |
| `profile` | 替换姓名、简介、关键词和统计。将 `avatar` 留空可显示莱茵生命阵营徽标。使用本地照片时填 `./avatar.jpg` 等相对路径，并将照片一起发布。 |
| `research` / `timeline` | 更新研究方向与履历。条目按数组顺序展示。 |
| `categories` / `projects` | 保留 `all` 分类，保证每个项目的 `category` 与分类 ID 匹配、项目 `id` 唯一。项目状态可用 `ACTIVE`、`DEPLOYED`、`PUBLISHED`，颜色可用 `orange`、`olive`、`teal`。按需提供 GitHub、论文和演示链接。 |
| `contact` | 更新邮箱和各个渠道。修改邮箱时同步更新 `channels` 内邮箱条目的 `value` 和 `mailto:` 链接。 |

本页使用公开昵称 Ethan 与公开 GitHub 链接。`timeline` 和 `contact.email` 留空时对应区域会隐藏。

## 视觉素材

莱茵生命阵营徽标来自《明日方舟》，权利归鹰角网络及相关权利人所有。此站为个人主页。素材来自 [PRTS Design 使用的游戏图像](https://github.com/MooncellWiki/prts-design/blob/master/preview/assets/camp/rhine.png)，以 `rhine-lab.png` 随站点加载。

## 4. 部署到 GitHub Pages

1. 在 GitHub 新建公开仓库 `<你的GitHub用户名>.github.io`，例如 `EthanTao.github.io`。
2. 上传这些文件，或用 Git 推送到 `main` 分支。让 `index.html` 位于仓库根目录，并保留 `data/profile.js` 的目录结构。
3. 打开仓库的 **Settings → Pages**。在 **Build and deployment** 下将 **Source** 设为 **Deploy from a branch**，然后选择 `main` 和 `/(root)`，点击 **Save**。
4. 部署完成后，从 **Settings → Pages** 打开站点。此后向发布分支推送修改，GitHub Pages 会自动更新。

详细步骤见 [GitHub Pages 官方快速入门](https://docs.github.com/en/pages/quickstart)。
