# 设计文档索引 · Design Docs

> 本目录记录站点每个页面的内容、布局、样式、组件、按钮与颜色，是修改页面前的第一份事实来源。
> Agent 的完整工作流程与硬性边界见根目录 [`AGENT.md`](../../AGENT.md)。

---

## 1. 目录约定

```
docs/
├── change.md                  # 页面变更记录（每次改页面必须登记；chang.md 为别名入口）
└── design/
    ├── README.md              # 本文件：文档规范、全局设计语言、页面索引
    └── pages/                 # 一个页面一份文档，格式完全一致
        ├── 01-home.md
        ├── 02-demo.md
        └── ...
```

- **一个页面一份文档**，文件名使用 `序号-页面简称.md`，序号与下表一致。
- 所有页面文档使用同一套章节标题（见第 3 节），不得增删章节、不得改名。
- 修改页面后，必须同步更新：页面文档 + [`docs/change.md`](../change.md) + 必要时本文件的页面索引。

## 2. 页面索引

| # | 页面文档 | 页面文件 | 线上路径 | 一句话定位 |
| --- | --- | --- | --- | --- |
| 01 | [首页](pages/01-home.md) | `index.html` | `/` | 游客导航 2.0、登岛票、十处地标、纪念册、时间轴与本机数据管理 |
| 02 | [项目演示](pages/02-demo.md) | `pages/demo.html` | `/pages/demo.html` | 放映剧院接入地图、路线返回、手记全文检索和旅行记录 |
| 03 | [小工具](pages/03-tool.md) | `pages/tool.html` | `/pages/tool.html` | 工具箱新增八项本地工具，支持收藏和最近六项记录 |
| 04 | [小技能 · 知识手册](pages/04-ai-knowledge.md) | `pages/AI.html` | `/pages/AI.html` | 关联笔记增加手记反向链接，知识手册可离线阅读 |
| 05 | [高性价比人生指南](pages/05-life-guide.md) | `pages/life-guide.html` | `/pages/life-guide.html` | 山林插图阅读器，支持字号调节、桌面专注阅读和在当前结果中随机阅读 |
| 06 | [工作经验库](pages/06-work.md) | `pages/work.html` | `/pages/work.html` | 工作台改为侧栏和经验卡，保留两篇原文及复制功能 |
| 07 | [问题排查库](pages/07-troubleshooting.md) | `pages/troubleshooting.html` | `/pages/troubleshooting.html` | 蓝色排查工作台，保留筛选、收藏与排查步骤 |
| 08 | [开发文档模板台](pages/08-doc-templates.md) | `pages/doc-templates.html` | `/pages/doc-templates.html` | 琥珀色模板工作台，增加模板区直达链接 |
| 09 | [命令与代码片段](pages/09-snippets.md) | `pages/snippets.html` | `/pages/snippets.html` | 淡紫色命令工作台，保留参数预览、导入和导出 |
| 10 | [前端设计规范库](pages/10-frontend-style.md) | `pages/frontend-style.html` | `/pages/frontend-style.html` | 设计规范库入口更新为设计工作台 3.0，沿用密码门 |
| 11 | [金融类](pages/11-frontend-finance.md) | `pages/frontend-finance.html` | `/pages/frontend-finance.html` | 墨绿与金色金融材质室，五套皮肤与账户、票据两种组件 |
| 12 | [系统级规范](pages/12-frontend-spec.md) | `pages/frontend-spec.html` | `/pages/frontend-spec.html` | 工作台新增按钮状态、可用性检查、JSON 导入与 React、Vue 组件示例 |
| 13 | [ERP 进销存](pages/13-frontend-erp.md) | `pages/frontend-ERP.html` | `/pages/frontend-ERP.html` | 采购台增加采购趋势线与库存矩阵分色，支持 Ctrl + K 模块跳转和地址栏历史 |
| 14 | [CRM 销售](pages/14-frontend-crm.md) | `pages/frontend-CRM.html` | `/pages/frontend-CRM.html` | 销售空间按商机阶段分色，显示商机总额与推进操作，支持 Ctrl + K 模块跳转和地址栏历史 |
| 15 | [SOP 流程](pages/15-frontend-sop.md) | `pages/frontend-SOP.html` | `/pages/frontend-SOP.html` | 流程手册采用纸张分栏并突出清单完成状态，支持 Ctrl + K 模块跳转和地址栏历史 |
| 16 | [BI 经营分析](pages/16-frontend-bi.md) | `pages/frontend-BI.html` | `/pages/frontend-BI.html` | 经营观测台使用深蓝画布、趋势图和渠道环图，支持 Ctrl + K 模块跳转和地址栏历史 |
| 17 | [HR / OA 审批](pages/17-frontend-oa.md) | `pages/frontend-OA.html` | `/pages/frontend-OA.html` | 审批收件箱突出当前申请、金额与审批进度，支持 Ctrl + K 模块跳转和地址栏历史 |
| 18 | [财务 / 费控](pages/18-frontend-fin.md) | `pages/frontend-FIN.html` | `/pages/frontend-FIN.html` | 资金账簿采用墨绿余额栏和纸面凭证，分栏显示借贷信息，支持 Ctrl + K 模块跳转和地址栏历史 |
| 19 | [内容小屋](pages/19-semantic-space.md) | `pages/semantic-space.html` | `/pages/semantic-space.html` | 内容小屋增加画质档位、旅行中心及站内搜索 |
| 20 | [知识群岛](pages/20-islands.md) | `pages/islands.html` | `/pages/islands.html` | 知识群岛增加画质档位、旅行中心、站内搜索与星空邮局直达 |
| 21 | [此刻 · Now](pages/21-now.md) | `pages/now.html` | `/pages/now.html` | 此刻页同步上线内容，阅读记录为空时单列推荐阅读 |
| 22 | [海湾工作室](pages/22-room.md) | `pages/room.html` | `/pages/room.html` | 海湾工作室支持自动、省电与精细画质，进入地图和旅行纪念册 |
| 23 | [项目模拟器](pages/23-cases.md) | `pages/cases.html` | `/pages/cases.html` | 七个实验支持预设、执行日志、数据流与结果对比，自动项目可调速和回放 |
| 24 | [快速了解我](pages/24-profile.md) | `pages/profile.html` | `/pages/profile.html` | 三分钟招聘官专线分为五站，代表项目可展开，保留完整打印简历 |
| 25 | [技术专栏](pages/25-journal.md) | `pages/journal.html` | `/pages/journal.html` | 数字花园提供年份、收藏、历史、续读、代码复制、引用和 RSS |
| 26 | [从 30 分钟到 3.5 分钟，一次 ERP 核算的重建](pages/26-essay-erp.md) | `pages/essay-erp.html` | `/pages/essay-erp.html` | 面对一套没有源码、没有文档的跨境系统，我先追踪一笔账如何变成一张报表。真正耗时的部分藏在按下核算按钮之前。 |
| 27 | [AI 视频生成，怎样让一批任务跑完](pages/27-essay-video.md) | `pages/essay-video.html` | `/pages/essay-video.html` | 当多个生成服务共用一个工作台，进度条背后需要回答三个问题。谁在等待、谁在运行、哪一条值得重试？ |
| 28 | [同一件商品，怎样走向三个不同的渠道](pages/28-essay-listing.md) | `pages/essay-listing.html` | `/pages/essay-listing.html` | 把商品维护和渠道校验分开，一件棉衫就能讲清多平台上架时值得保留的差异。 |
| 29 | [把 83 个片段装进一间可以拆开的房子](pages/29-essay-house.md) | `pages/essay-house.html` | `/pages/essay-house.html` | 一间内容小屋既能解释资料来自哪里，也能让人看到检索结果为什么有些进了上下文，有些留在门外。 |
| 30 | [在静态博客里搭一座会变天的岛](pages/30-essay-island.md) | `pages/essay-island.html` | `/pages/essay-island.html` | 从海湾第一缕晨光，到工作室亮起的小灯。把时间、空间和浏览习惯交给几个彼此独立的状态。 |
| 31 | [迷路小岛](pages/31-404.md) | `404.html` | `/404.html` | 未找到页面或离线未缓存时，引导返回首页与离线书架。 |

## 3. 页面文档统一格式

每份页面文档必须且只能包含以下章节：

1. `## 1. 元信息` —— 文件、路径、标题、样式/脚本依赖、数据来源、访问控制、更新时间。
2. `## 2. 页面定位` —— 这个页面解决什么问题、给谁看。
3. `## 3. 页面结构` —— 从上到下的区块清单（锚点、内容、源码位置）。
4. `## 4. 布局` —— 容器宽度、栅格、首屏、断点、层级。
5. `## 5. 视觉样式` —— 5.1 颜色 / 5.2 字体 / 5.3 间距与形状 / 5.4 动效。
6. `## 6. 组件清单` —— 组件名、关键类名或函数、说明。
7. `## 7. 按钮与入口` —— 文案、类名、行为、去向。
8. `## 8. 交互与状态` —— 交互、空态、加载态、键盘与无障碍。
9. `## 9. 响应式` —— 断点与布局变化。
10. `## 10. 内容维护` —— 「想改什么 → 改哪里」速查表。
11. `## 11. 修改须知` —— 关联文件、风险点、必须同步的文档。

> 新增页面时，复制任意一份现有页面文档作为骨架，只替换事实，不改章节结构。

## 4. 全局设计语言

公开页面以深圳湾为主题。首页、项目演示、知识手册、小工具、此刻、海湾工作室、项目模拟器、快速了解我和技术专栏共用导航、搜索、纸飞机标志及明暗主题，内容小屋与其他专用页面保留各自的界面。

Bayson Island 的主导航页（含五篇独立手记）与知识群岛共用 `css/island-ui.css` 和 `script/island-ui.js`。签名条提供旅行护照和本地命令行。首页另有 `script/shore.js` 和 `script/stories.js`，群岛使用本地 Three.js。主题、印章、愿望、近况副本及到访记录只保存在当前浏览器。

场景、节日、阅读陪伴及转场共用 `css/life.css` 与 `script/life.js`。旅行偏好、设计方案、阅读位置、信件和航海收藏均使用当前浏览器存储。新页面和数据文件均可直接随站点发布。

### 游客导航

从[首页](../../index.html#tour)的灯塔导览卡或主导航页的「游客导航」进入。首页显示推荐顺序，选择站点即可直接出发。内容小屋和知识群岛沿用各自的顶栏，仅在通过路线访问时加上导览条。

| 路线 | 建议时间 | 浏览顺序 |
| --- | --- | --- |
| 初次来访 `first` | 约 8 分钟 | 快速了解我 → 项目演示 → 跨境 ERP 模拟 → 核算系统复盘 → 此刻 |
| 技术探访 `tech` | 约 12 分钟 | AI 助手模拟 → 内容小屋 → 小屋搭建手记 → 知识手册 → 开发工具箱 |
| 小岛漫游 `roam` | 约 9 分钟 | 海湾工作室 → 知识图谱 → 内容小屋 → 知识群岛 |
| 招聘官专线 `hire` | 约 3 分钟 | 个人定位 30 秒 → 代表项目 60 秒 → 工程能力 40 秒 → 工作经历 30 秒 → 简历与联系 20 秒 |

- [guide.js](../../script/guide.js) 的 `routes` 定义提示、预计用时与目标地址。`?tour=` 选择路线，页面和锚点决定站点。离开路线时 `leg` 保留原站号。项目或文章改变后显示返回入口。切换线路与翻站均由访客决定。
- 最近一次到站记录写入本机 `bayson.tour.v1`，仅保存路线编号与站序。预览不记进度，退出保留记录，主动结束清除对应记录。关闭浏览器存储后仍能逐站浏览。首页静态链接在脚本不可用时仍能直达五个目的页。
- [guide.css](../../css/guide.css) 使用主站主题和[灯塔插画](../../images/sky/guide.svg)。路线选择使用原生对话框，支持键盘和 Esc，导览条随页面滚动，打印或专注阅读时隐藏。

### 旅行中心和离线阅读

- [旅行中心](../../script/isle.js) 共用 [isle.css](../../css/isle.css)。首页 `#world` 显示十处地标，访问四个不同公开页面解锁隐藏地点。`#book` 显示本机居民证、足迹、收藏统计、橘子日记和可下载纪念票。`#storage` 支持画质、安装与数据管理。旅程和记录只写入本机，导出的 JSON 可能包含信件和愿望，恢复或清除会提示确认。
- [站内搜索](../../script/sky.js) 支持 /、Ctrl 或 ⌘ + K。正文来自 [posts.js](../../data/posts.js)，链接指向独立文章。项目、工具与手册按需读取公开页面。专栏保留 [旧入口](../../pages/journal.html#erp)，可订阅 [RSS](../../feed.xml)。
- 用 HTTPS 或 localhost 访问，首次在线安装 [Service Worker](../../sw.js) 后才有离线阅读。缓存以明确文件清单为限，覆盖首页、手册、手记和必要资源，排除密码页、第三方内容及大型 3D 场景。站点仍由 GitHub Pages 直接提供静态文件。公开页使用正式 canonical 链接和静态分享信息，导览参数不进入标准地址。
- 修改模板、文章或离线资源后运行 `node script/build-island.mjs`，提交独立文章、RSS、[站点地图](../../sitemap.xml) 和 [缓存清单](../../offline-assets.js)。`python script/check-site.py` 校验本站文件、脚本、文档和订阅内容。[自动检查](../../.github/workflows/check.yml) 在推送和拉取请求时检查生成结果是否同步，不负责部署。
- [场景画质](../../script/quality.js) 供三处 Three.js 场景使用。自动模式参考设备内存、并发、数据节省和系统动效偏好。省电档限制像素比和刷新频率，手动选择在下次加载时生效。

### 4.1 主站色板（`css/sky.css`）

| 用途 | 变量 | 色值 |
| --- | --- | --- |
| 背景、卡片 | --paper、--card | #f7f9fd、#fff |
| 正文、辅助文字 | --ink、--muted | #152340、#53637f |
| 主色、辅色 | --blue、--teal | #2864ee、#147a76 |
| 描边、浅蓝色 | --line、--tint | #dfe7f3、#eaf1ff |
| 夜间背景、卡片 | html.night | #0c1528、#152239 |
| 夜间正文、辅助 | html.night | #eef5ff、#aec0dd |
| 夜间主色、辅色 | html.night | #8ebaff、#6cdbd4 |

容器最大宽度 1160px。导航高 78px，900px 及以下使用 68px 移动菜单。Outfit 用于品牌，首页另有 Caveat 手写体与 Noto Sans SC 标题子集，字体和许可均在 `fonts/`。九页的导航 HTML 保持同步，公共逻辑见 `script/sky.js`。站内搜索仅按需读取公开内容，主题偏好键为 `bayson.theme`。

### 4.2 工具页材质

| 页面族 | 主色 | 材质关键词 |
| --- | --- | --- |
| 首页 / 项目演示 | `#2864ee` + `#147a76` | 城市插画、蓝色强调、明暗主题 |
| 工作台四页（work / troubleshooting / doc-templates / snippets） | `#0c1425` + `#141f34` | 深蓝工作台，四页依次使用薄荷、蓝、琥珀和紫色 |
| 小工具 / 小技能 | `#7544d2` + `#087a6a` | 本地矢量插画、侧栏工具、笔记卡片 |
| 人生指南 | `#226b53` + `#f8f6ef` | 山林封面、目录和长文卡片，明暗双主题 |
| 内容小屋（语义空间） | `#8adfff` + `#080f20` | 昼夜岛屿、玻璃幕墙、拆解高亮与等宽标注 |
| 前端设计规范库 | `#5146de` + `#f6f7fc` | 插画与示例缩略图，业务系统独立配色 |

### 4.3 企业级 UI 令牌（`pages/css/frontend-base.css`）

作用域 `.sy-scope`：

- 底色 `--bg:#f6f7f9`、表面 `--surface:#fff`、描边 `--border:#e4e7ec`
- 文字 `--text:#101828` / `--text-2:#5b6573` / `--text-3:#8a94a3`
- 主色 `--primary:#4f46e5`，语义色 success `#0f9d63`、warning `#b45309`、danger `#d92d20`、info `#0b6bcb`
- 涨跌：`--up:#d92d20`（涨红）、`--down:#0f9d63`（跌绿，A 股口径）
- 间距 4pt 栅格 `--s1…--s9`（4→56px），圆角 `--r-sm…--r-xl`（6→14px）
- 阴影 `--sh-1/2/3`，动效 `--t1:120ms`、`--t2:180ms`、`--t3:240ms`，缓动 `cubic-bezier(.2,.8,.2,1)`

通用组件类以 `sy-` 前缀：`sy-btn(-primary/-secondary/-ghost/-danger)`、`sy-input`、`sy-select`、`sy-check`、`sy-switch`、`sy-seg`、`sy-badge`、`sy-avatar`、`sy-tabs`、`sy-table`、`sy-pager`、`sy-modal`、`sy-drawer`、`sy-toast`、`sy-cmdk`、`sy-empty`、`sy-skel`、`sy-kpi`、`sy-kanban`、`sy-steps`、`sy-chart`。

页面骨架使用 `fa-` 前缀（`fa-shell`、`fa-top`、`fa-side`、`fa-main`、`fa-tabs`、`fa-crumbs`、`fa-search`、`fa-modal`、`fa-toast-wrap`），由 `pages/js/frontend-core.js` 的 `FA.boot()` 渲染；业务模块用 `FA.kpi / FA.panel / FA.table / FA.form` 组合页面。

## 5. 维护规则

1. **先读文档再改代码**：改任何页面前，先读对应页面文档与 `docs/change.md`。
2. **代码与文档同步**：代码改完，页面文档的「结构 / 样式 / 组件 / 按钮」四处必须复核，过时描述要一起改。
3. **变更必须落账**：每次改动在 `docs/change.md` 对应页面章节追加一条记录（日期、类型、改了什么、影响文件）。
4. **颜色不硬编码**：优先使用现有 CSS 变量；新增颜色先写进对应样式文件的 `:root`，再在页面文档登记。
5. **按钮不裸写**：优先复用现有的 `btn` / `sy-btn` / `studio-pill` / `chip` / `fs-d-btn` 等类，避免一页一套按钮。
6. **密码门只做弱隔离**：`gate` / `egg` 相关密码是前端明文校验，不是安全边界，文档中只描述机制、不记录密码值。
