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
| 01 | [首页](pages/01-home.md) | `index.html` | `/` | 深圳湾五时段、七个项目流程、六站成长地图及互动彩蛋，保留头像三连击和原经历 |
| 02 | [项目演示](pages/02-demo.md) | `pages/demo.html` | `/pages/demo.html` | 放映室接入群岛和近况导航、旅行护照、终端及休息人物签名 |
| 03 | [小工具](pages/03-tool.md) | `pages/tool.html` | `/pages/tool.html` | 工具箱增加群岛和近况入口、旅行护照、终端及编程人物签名 |
| 04 | [小技能 · 知识手册](pages/04-ai-knowledge.md) | `pages/AI.html` | `/pages/AI.html` | 手册增加群岛和近况入口、旅行护照、终端及阅读人物签名 |
| 05 | [高性价比人生指南](pages/05-life-guide.md) | `pages/life-guide.html` | `/pages/life-guide.html` | 山林插图阅读器，支持字号调节、桌面专注阅读和在当前结果中随机阅读 |
| 06 | [工作经验库](pages/06-work.md) | `pages/work.html` | `/pages/work.html` | 工作台改为侧栏和经验卡，保留两篇原文及复制功能 |
| 07 | [问题排查库](pages/07-troubleshooting.md) | `pages/troubleshooting.html` | `/pages/troubleshooting.html` | 蓝色排查工作台，保留筛选、收藏与排查步骤 |
| 08 | [开发文档模板台](pages/08-doc-templates.md) | `pages/doc-templates.html` | `/pages/doc-templates.html` | 琥珀色模板工作台，增加模板区直达链接 |
| 09 | [命令与代码片段](pages/09-snippets.md) | `pages/snippets.html` | `/pages/snippets.html` | 淡紫色命令工作台，保留参数预览、导入和导出 |
| 10 | [前端设计规范库](pages/10-frontend-style.md) | `pages/frontend-style.html` | `/pages/frontend-style.html` | 规范库首屏可直达设计工作台，更新系统规范实景缩略图 |
| 11 | [金融类](pages/11-frontend-finance.md) | `pages/frontend-finance.html` | `/pages/frontend-finance.html` | 墨绿与金色金融材质室，五套皮肤与账户、票据两种组件 |
| 12 | [系统级规范](pages/12-frontend-spec.md) | `pages/frontend-spec.html` | `/pages/frontend-spec.html` | 新增主题、组件和动效工作台，支持设备预览、对比、源码下载与提示词 |
| 13 | [ERP 进销存](pages/13-frontend-erp.md) | `pages/frontend-ERP.html` | `/pages/frontend-ERP.html` | 采购台增加采购趋势线与库存矩阵分色，支持 Ctrl + K 模块跳转和地址栏历史 |
| 14 | [CRM 销售](pages/14-frontend-crm.md) | `pages/frontend-CRM.html` | `/pages/frontend-CRM.html` | 销售空间按商机阶段分色，显示商机总额与推进操作，支持 Ctrl + K 模块跳转和地址栏历史 |
| 15 | [SOP 流程](pages/15-frontend-sop.md) | `pages/frontend-SOP.html` | `/pages/frontend-SOP.html` | 流程手册采用纸张分栏并突出清单完成状态，支持 Ctrl + K 模块跳转和地址栏历史 |
| 16 | [BI 经营分析](pages/16-frontend-bi.md) | `pages/frontend-BI.html` | `/pages/frontend-BI.html` | 经营观测台使用深蓝画布、趋势图和渠道环图，支持 Ctrl + K 模块跳转和地址栏历史 |
| 17 | [HR / OA 审批](pages/17-frontend-oa.md) | `pages/frontend-OA.html` | `/pages/frontend-OA.html` | 审批收件箱突出当前申请、金额与审批进度，支持 Ctrl + K 模块跳转和地址栏历史 |
| 18 | [财务 / 费控](pages/18-frontend-fin.md) | `pages/frontend-FIN.html` | `/pages/frontend-FIN.html` | 资金账簿采用墨绿余额栏和纸面凭证，分栏显示借贷信息，支持 Ctrl + K 模块跳转和地址栏历史 |
| 19 | [内容小屋](pages/19-semantic-space.md) | `pages/semantic-space.html` | `/pages/semantic-space.html` | 小屋顶栏增加知识群岛入口，原有拆解与检索继续可用 |
| 20 | [知识群岛](pages/20-islands.md) | `pages/islands.html` | `/pages/islands.html` | 六座 Three.js 小岛支持航行、夜航、隐藏坐标和无 WebGL 的简易航线图 |
| 21 | [此刻 · Now](pages/21-now.md) | `pages/now.html` | `/pages/now.html` | 近况、年度目标与更新日志，可编辑本机副本和导出公开数据 |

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

公开页面以深圳湾为主题。首页、项目演示、知识手册、小工具和此刻共用导航、搜索、纸飞机标志及明暗主题，内容小屋与其他专用页面保留各自的界面。

Bayson Island 的五个主导航页与知识群岛共用 `css/island-ui.css` 和 `script/island-ui.js`。签名条提供旅行护照和本地命令行。首页另有 `script/shore.js` 和 `script/stories.js`，群岛使用本地 Three.js。主题、印章、愿望、近况副本及到访记录只保存在当前浏览器。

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

容器最大宽度 1160px。导航高 78px，900px 及以下使用 68px 移动菜单。Outfit 用于品牌，首页另有 Caveat 手写体与 Noto Sans SC 标题子集，字体和许可均在 `fonts/`。五页的导航 HTML 保持同步，公共逻辑见 `script/sky.js`。站内搜索仅按需读取公开内容，主题偏好键为 `bayson.theme`。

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
