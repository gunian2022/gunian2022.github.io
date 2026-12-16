# 页面变更记录 · Change Log

> 站点每个页面的变更账本。**改页面必须记账**：代码改动与页面文档、本记录三者同步。
> 完整流程（必读顺序、文档同步矩阵、自检清单）见根目录 [`AGENT.md`](../AGENT.md)。

---

## 0. 使用规则

1. **一处改动，一条记录**：每次修改某个页面，就在本文对应页面的小节追加一行，不要合并多次无关改动。
2. **只写已发生的事实**：没做的改动不写；计划中的改动写到对应 OpenSpec change 里，不写进本文件。
3. **类型固定**：`新增` / `修改` / `修复` / `重构` / `删除` / `文档`。
4. **影响文件写全**：HTML / CSS / JS / 图片资源，多个用 `、` 分隔，路径相对仓库根。
5. **同步文档写全**：本次是否更新了 `docs/design/pages/*.md`、`docs/design/README.md`。
6. **最新在上**：每个页面小节内，新记录插在表格最上方。

记录格式（表格列不可增删）：

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-11-30 | 首页 | 修改 | 拓嘉达摘要与详情补充 Amazon、TikTok Shop、Shopee 及领星、聚水潭、妙手对接经历 |

## 1. 变更总览（最近 20 条）

| 日期 | 页面 | 类型 | 一句话说明 |
| --- | --- | --- | --- |
| 2026-12-16 | 公开页面、规范库与六个新页面 | 修改 | 四条路线、岛屿地图、项目实验室、16 个工具、设计工作台 3.0、数字花园、离线阅读与自动检查 |
| 2026-12-16 | 首页及 10 个公开内页 | 修改 | 增加游客导航、三条主题路线、逐站提示、跳站和本机续游 |
| 2026-12-16 | 项目模拟器 | 修改 | 智能家居、材料分析、AI 助手和商品上架支持自动分步演示，业务协作保留手动切换角色 |
| 2026-12-16 | 首页 | 修改 | 加入四季、节日、橘猫养成、快速了解我和模拟器入口，保持工作经历与头像彩蛋 |
| 2026-12-16 | 海湾工作室 | 新增 | 在三维房间里探索九个物件，切换昼夜、旋转视角和玩接信游戏 |
| 2026-12-16 | 项目模拟器 | 新增 | 七个独立的本机业务演示，支持调整输入、观察结果及回到案例 |
| 2026-12-16 | 快速了解我 | 新增 | 简历速览、工程技能树、七个案例和打印版 |
| 2026-12-16 | 技术专栏 | 新增 | 五篇工程手记、阅读进度和关联 47 份内容的可交互知识图谱 |
| 2026-12-16 | 知识群岛 | 修改 | 增加海洋动物、航海志、纪念品、明信片与时光邮局 |
| 2026-12-16 | 系统级规范 | 修改 | 设计工作台新增六套风格、排版与曲线、拖放布局、检查、收藏和 JSON 令牌 |
| 2026-12-16 | 前端设计规范库 | 修改 | 更新设计工作台 2.0 入口与实景封面 |
| 2026-12-16 | 内容小屋 | 修改 | 小屋接入镜头转场，页脚可打开知识图谱 |
| 2026-12-16 | 项目演示 | 修改 | 放映室增加交互模拟器、专栏导航和开幕转场 |
| 2026-12-16 | 小工具 | 修改 | 工具箱接入新版探索导航、搜索、橘猫和转场 |
| 2026-12-16 | 小技能 · 知识手册 | 修改 | 增加图谱入口、阅读陪伴、翻页转场和文章检索 |
| 2026-12-16 | 此刻 · Now | 修改 | 近况页同步新导航与文章搜索，支持橘猫阅读陪伴 |
| 2026-12-16 | 首页 | 修改 | 深圳湾五时段、七个项目流程、六站成长地图及互动彩蛋，保留头像三连击和原经历 |
| 2026-12-16 | 知识群岛 | 新增 | 六座 Three.js 小岛支持航行、夜航、隐藏坐标和无 WebGL 的简易航线图 |
| 2026-12-16 | 此刻 · Now | 新增 | 近况、年度目标与更新日志，可编辑本机副本和导出公开数据 |
| 2026-12-16 | 前端设计规范库 | 修改 | 规范库首屏可直达设计工作台，更新系统规范实景缩略图 |

---

## 2. 首页

页面文档：[01-home.md](design/pages/01-home.md) · 文件：`index.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 游客导航 2.0、登岛票、十处地标、纪念册、时间轴与本机数据管理，同步分享卡片与标准地址 | index.html、script/timeline.js、README.md、script/build-island.mjs、script/check-site.py、.github/workflows/check.yml、robots.txt、sitemap.xml、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/01-home.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 首页新增灯塔导览卡和三条推荐路线，支持直达站点与继续游览，仓库 README 增加入站链接 | README.md、index.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/01-home.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 加入四季、节日、橘猫养成、快速了解我和模拟器入口，保持工作经历与头像彩蛋 | index.html、css/life.css、script/life.js、script/island-ui.js、script/sky.js、script/stories.js | docs/design/pages/01-home.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 深圳湾五时段、七个项目流程、六站成长地图及互动彩蛋，保留头像三连击和原经历 | index.html、css/shore.css、script/shore.js、script/stories.js、images/sky/pixel.svg、css/island-ui.css、script/island-ui.js、images/sky/mark.svg | docs/design/pages/01-home.md、docs/design/README.md | Codex |
| 2026-12-16 | 重构 | bayson 品牌和深圳湾首屏，三连击头像后可通过图标或下拉框选择六个隐藏入口 | index.html、css/sky.css、script/sky.js、script/main.js、README.md | docs/design/pages/01-home.md、docs/design/README.md | Codex |
| 2026-12-16 | 重构 | 深圳湾插画首屏、精选与分类项目、案例对话框、笔记与工具入口，保留履历和隐藏入口 | index.html、css/blog.css、script/main.js、images/sky/*、fonts/*、css/sky.css、script/sky.js | docs/design/pages/01-home.md、docs/design/README.md | Codex |
| 2026-11-30 | 修改 | 拓嘉达摘要补充电商及 SaaS 平台名称，详情新增「电商平台与 SaaS 系统集成」，说明平台对接、SaaS 衔接及适配处理 | `index.html` | `docs/design/pages/01-home.md` | Codex |
| 2026-11-30 | 修改 | 扩充云敖工作经历为九个内容维度及技术标签，每个维度补充职责、实现与问题处理细节；沿用摘要、折叠详情和全屏阅读，保留用户确认的时间 | `index.html` | `docs/design/pages/01-home.md` | Codex |
| 2026-11-30 | 首页 | 修改 | 参照拓嘉达内容维度扩充云敖工作详情，增加职责协作、复杂交互、问题排查、多语言原型和工程成果 |
| 2026-11-30 | 修改 | 移除保单信托项目卡及对应入口；保险中介业务管理平台更名为中介业务管理平台，详情新增「04 / 结果」；拓嘉达时间改为 2026.05~2026.08，云敖改为 2026.09~2026.11；项目计数同步为 7 | `index.html` | `docs/design/pages/01-home.md` | Codex |
| 2026-11-30 | 首页 | 修改 | 项目仅新增中介业务管理平台并补充成果，移除信托项目卡，按用户确认更新拓嘉达及云敖任职时间 |
| 2026-11-29 | 修改 | 新增云敖工作经历与两项业务系统案例，突出 Flutter 三端、微信生态和 eSign Global；保留原有电商及 AI 案例，同步简介、技能与项目计数；未确认的任职时间不填 | `index.html` | `docs/design/pages/01-home.md` | Codex |
| 2026-10-26 | 修改 | `#lab` 入口文案同步小屋改版：眉题 `VECTOR SPACE` → `CONTENT HOUSE`，标题改为「78 段笔记，装进一间可以拆开的房子」，说明改为 7 个主题展台与拆解；`aria-label` 与 `.lab-entry` 行为不变 | `index.html` | `docs/design/pages/01-home.md` | Agent |
| 2026-10-25 | 修改 | 在 `#practice` 与 `#experience` 之间新增 `#lab` 交互实验区块：整宽横条卡（眉题 / 标题 / 说明 / 3 个技术标签 / 「走进去」按钮），入口指向 `pages/semantic-space.html`；窄屏折为单列 | `index.html`、`css/blog.css` | `docs/design/pages/01-home.md` | Agent |
| 2026-10-24 | 文档 | 建立首页文档基线：整理 10 个区块、双栏/两列布局、纸感配色、16 类组件与按钮入口；代码未改动 | — | `docs/design/pages/01-home.md` | Agent |

## 3. 项目演示

页面文档：[02-demo.md](design/pages/02-demo.md) · 文件：`pages/demo.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 放映剧院接入地图、路线返回、手记全文检索和旅行记录，同步分享卡片与标准地址 | pages/demo.html、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/02-demo.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 初次来访第 2 站，提示查看跨境 ERP 的第 4 张截图 | pages/demo.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/02-demo.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 放映室增加交互模拟器、专栏导航和开幕转场 | pages/demo.html、css/life.css、script/life.js、script/island-ui.js、script/sky.js | docs/design/pages/02-demo.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 放映室接入群岛和近况导航、旅行护照、终端及休息人物签名 | pages/demo.html、css/island-ui.css、script/island-ui.js、images/sky/mark.svg | docs/design/pages/02-demo.md、docs/design/README.md | Codex |
| 2026-12-16 | 重构 | 蓝色放映室封面，直达 ERP、上架和实战录像三个展区 | pages/demo.html、css/sky.css、script/sky.js、images/sky/demo.svg | docs/design/pages/02-demo.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 接入公共导航、跨页搜索与明暗主题，统一展厅和画廊配色 | pages/demo.html、css/sky.css、script/sky.js、images/sky/plane.svg、fonts/outfit.woff2、fonts/outfit-LICENSE.txt | docs/design/pages/02-demo.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立项目演示文档基线：ERP 7 图 + 上架 4 图 + 2 段视频，截图画廊与双弹窗交互；代码未改动 | — | `docs/design/pages/02-demo.md` | Agent |

## 4. 小工具

页面文档：[03-tool.md](design/pages/03-tool.md) · 文件：`pages/tool.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 工具箱新增八项本地工具，支持收藏和最近六项记录，同步分享卡片与标准地址 | pages/tool.html、js/extra-tools.js、js/tool-workbench.js、css/tool-workbench.css、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/03-tool.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 技术探访第 5 站，可结束游览或更换路线 | pages/tool.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/03-tool.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 工具箱接入新版探索导航、搜索、橘猫和转场 | pages/tool.html、css/life.css、script/life.js、script/island-ui.js、script/sky.js | docs/design/pages/03-tool.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 工具箱增加群岛和近况入口、旅行护照、终端及编程人物签名 | pages/tool.html、css/island-ui.css、script/island-ui.js、images/sky/mark.svg | docs/design/pages/03-tool.md、docs/design/README.md | Codex |
| 2026-12-16 | 重构 | 紫色终端与扳手插画，八个工具共用侧栏和输入面板 | pages/tool.html、css/sky.css、script/sky.js、images/sky/tool.svg | docs/design/pages/03-tool.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 接入公共导航、搜索与主题，调整工具工作区、输入和操作按钮 | pages/tool.html、css/sky.css、script/sky.js、images/sky/plane.svg、fonts/outfit.woff2、fonts/outfit-LICENSE.txt | docs/design/pages/03-tool.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立小工具文档基线：8 个工具、侧栏筛选/搜索、hash 与 localStorage 记忆、窄屏输入/结果切换；代码未改动 | — | `docs/design/pages/03-tool.md` | Agent |

## 5. 小技能 · 知识手册

页面文档：[04-ai-knowledge.md](design/pages/04-ai-knowledge.md) · 文件：`pages/AI.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 关联笔记增加手记反向链接，知识手册可离线阅读，同步分享卡片与标准地址 | pages/AI.html、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/04-ai-knowledge.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 技术探访第 4 站，从代理规则收藏前往工具箱 | pages/AI.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/04-ai-knowledge.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 增加图谱入口、阅读陪伴、翻页转场和文章检索 | pages/AI.html、css/life.css、script/life.js、script/island-ui.js、script/sky.js | docs/design/pages/04-ai-knowledge.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 手册增加群岛和近况入口、旅行护照、终端及阅读人物签名 | pages/AI.html、css/island-ui.css、script/island-ui.js、images/sky/mark.svg | docs/design/pages/04-ai-knowledge.md、docs/design/README.md | Codex |
| 2026-12-16 | 重构 | 绿色手册封面，35 条笔记支持本机收藏和组合筛选 | pages/AI.html、css/sky.css、script/sky.js、script/AI.js、images/sky/AI.svg | docs/design/pages/04-ai-knowledge.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 统一页头与主题，为 35 条笔记增加独立锚点并自动展开检索目标 | pages/AI.html、script/AI.js、css/sky.css、script/sky.js、images/sky/plane.svg、fonts/outfit.woff2、fonts/outfit-LICENSE.txt | docs/design/pages/04-ai-knowledge.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立知识手册文档基线：6 主题 35 条笔记、搜索/分类/复制全文/复制全部规则、手册封面；代码未改动 | — | `docs/design/pages/04-ai-knowledge.md` | Agent |

## 6. 高性价比人生指南

页面文档：[05-life-guide.md](design/pages/05-life-guide.md) · 文件：`pages/life-guide.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 山林插图阅读器，支持字号调节、桌面专注阅读和在当前结果中随机阅读 | pages/life-guide.html | docs/design/pages/05-life-guide.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立人生指南文档基线：34 节 650 条、顶栏/侧栏目录、A 级与说人话筛选、明暗主题、收藏与续读；代码未改动 | — | `docs/design/pages/05-life-guide.md` | Agent |

## 7. 工作经验库

页面文档：[06-work.md](design/pages/06-work.md) · 文件：`pages/work.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 工作台改为侧栏和经验卡，保留两篇原文及复制功能 | pages/work.html、css/entry.css、css/desk.css、images/library/wave.svg、images/sky/plane.svg | docs/design/pages/06-work.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立工作经验库文档基线：2 条经验、深夜蓝主题、折叠卡片、命令复制与撤销块；代码未改动 | — | `docs/design/pages/06-work.md` | Agent |

## 8. 问题排查库

页面文档：[07-troubleshooting.md](design/pages/07-troubleshooting.md) · 文件：`pages/troubleshooting.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 蓝色排查工作台，保留筛选、收藏与排查步骤 | pages/troubleshooting.html、css/entry.css、css/desk.css、images/library/wave.svg、images/sky/plane.svg | docs/design/pages/07-troubleshooting.md、docs/design/README.md | Codex |
| 2026-10-25 | 修改 | 改为纯只读：删除「记录问题」按钮、记录对话框、编辑 / 删除操作、JSON 导入导出与 300 条上限；条目只来自 `builtins` 数组；收藏改存独立键 `work-hub.troubleshooting.favorites.v1`，首次加载从旧键迁移 favorites 并过滤失效 id；首屏、空态、存储状态文案同步改写 | `pages/troubleshooting.html`、`js/troubleshooting.js` | `docs/design/pages/07-troubleshooting.md` | Agent |
| 2026-10-24 | 文档 | 建立问题排查库文档基线：内置 8 条、搜索/分类/收藏、本地增删改、JSON 备份；代码未改动 | — | `docs/design/pages/07-troubleshooting.md` | Agent |

## 9. 开发文档模板台

页面文档：[08-doc-templates.md](design/pages/08-doc-templates.md) · 文件：`pages/doc-templates.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 琥珀色模板工作台，增加模板区直达链接 | pages/doc-templates.html、css/entry.css、css/desk.css、images/library/wave.svg、images/sky/plane.svg | docs/design/pages/08-doc-templates.md、docs/design/README.md | Codex |
| 2026-11-12 | 修改 | `id: 'agent'` 骨架新增第 9 节「Demo 页面与 Mock 数据规则」四条：demo 页面不出现「演示 / 备注」及同类字样且与正式页面无差别、状态值改动同步全部 Mock 数据、Mock 依系统业务逻辑生成、卡片数字与标题同行；第 10 节「提交与交付」加验证门槛（小改动不额外测试、大改动先询问用户是否验证），第 11 节禁止事项补对应红线；原 9 / 10 / 11 节顺延为 10 / 11 / 12，数据 updatedAt 同步 | `js/project-doc-templates.js` | `docs/design/pages/08-doc-templates.md`、`docs/change.md` | Agent |
| 2026-11-03 | 修改 | 补充「选项形态唯一」规范：点击按钮弹出一组选项统一用按钮下拉框。`spec-visual` 7.3 拆为 7.3.1 表单内选择 + 7.3.2 按钮下拉框（形态判定表、触发器/面板/选项/当前项/危险项/数量/键盘/移动端/禁止），8.4 气泡表与 13 章禁止事项同步；`spec-page` 加 C-05、A-05 与两条约束；`spec-single` 2.6 内嵌同规格；`design-page` 与 `design-single` 按钮表加 A-05；`AGENT.md` 第 6 节、`coding` 第 6 章各加一条；页面规则 9→10 条，SPEC 卡文案同步 | `js/project-doc-templates.js`、`pages/doc-templates.html` | `docs/design/pages/08-doc-templates.md`、`docs/change.md` | Agent |
| 2026-11-03 | 重构 | design / spec / tasks 从「只有标题的骨架」升级为可执行规范。新增 `docs/spec/设计规范.md`（14 章：设计基调、颜色令牌含涨跌色、字号阶梯、间距圆角描边阴影、布局断点、按钮 6 型 5 态、输入与选择控件、表格、标签卡片分页图标、模态框/抽屉/Toast/Tooltip/z-index、滚动条、动效、双端一致、无障碍、禁止事项、变更记录）。design 页模板改为字段双表（清单 + 场景理由含「不填的后果」）并给 B/C/A/F 编号；spec 页模板改为本页样式取值、骨架尺寸、区块规范、字段约束与校验明细、按钮与弹层表、双端一致、响应式、性能安全、AC 验收表、自测清单；tasks 页模板改为拆分粒度 + 每页固定 12 条标准任务包（T-001~T-012）+ 明细格式 + DoD。slim 版 spec.md 内嵌全局规范。页面新增「三份文档分工」三栏卡与 5 步流程，规则 4→9 条，详情元信息加骨架规模，形态位置数 >5 改为 14 个、≤5 仍 11 个 | `pages/doc-templates.html`、`css/doc-templates.css`、`js/project-doc-templates.js`、`js/doc-templates.js` | `docs/design/pages/08-doc-templates.md`、`docs/design/README.md`、`docs/change.md` | Agent |
| 2026-10-25 | 修改 | ≤5 页形态改为扁平结构：不建 design / tasks / spec 三个文件夹，docs 下直接放 design.md、tasks.md、spec.md 和一份 变更记录.md；archive/ 保留；形态位置数改为 >5 13 个、≤5 11 个 | `pages/doc-templates.html`、`js/project-doc-templates.js`、`js/doc-templates.js` | `docs/design/pages/08-doc-templates.md`、`docs/design/README.md` | Agent |
| 2026-10-25 | 重构 | 4 层级改为 docs 双形态目录骨架：页面 >5 建 pages/、≤5 合并单文件；16 份标题级模板、两个资料输入、整套复制与 ZIP；删除重复表单、Markdown 编辑器与草稿导入导出；样式拆到 `css/doc-templates.css`，存储升到 v2 并迁移 v1 资料 | `pages/doc-templates.html`、`css/doc-templates.css`、`js/project-doc-templates.js`、`js/doc-templates.js` | `docs/design/pages/08-doc-templates.md`、`docs/design/README.md` | Agent |
| 2026-10-24 | 文档 | 建立文档模板台基线：4 层级 3/5/8/10 份、变量表单、Markdown 编辑器、ZIP 导出、草稿备份；代码未改动 | — | `docs/design/pages/08-doc-templates.md` | Agent |

## 10. 命令与代码片段

页面文档：[09-snippets.md](design/pages/09-snippets.md) · 文件：`pages/snippets.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 淡紫色命令工作台，保留参数预览、导入和导出 | pages/snippets.html、css/entry.css、css/desk.css、images/library/wave.svg、images/sky/plane.svg | docs/design/pages/09-snippets.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立片段库基线：16 条内置、6 类分类、参数化预览、收藏与 JSON 导入导出；代码未改动 | — | `docs/design/pages/09-snippets.md` | Agent |

## 11. 前端设计规范库

页面文档：[10-frontend-style.md](design/pages/10-frontend-style.md) · 文件：`pages/frontend-style.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 设计规范库入口更新为设计工作台 3.0，沿用密码门 | pages/frontend-style.html | docs/design/pages/10-frontend-style.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 更新设计工作台 2.0 入口与实景封面 | pages/frontend-style.html、images/library/spec.jpg | docs/design/pages/10-frontend-style.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 规范库首屏可直达设计工作台，更新系统规范实景缩略图 | pages/frontend-style.html、images/library/spec.jpg | docs/design/pages/10-frontend-style.md、docs/design/README.md | Codex |
| 2026-12-16 | 重构 | 设计库展示九类示例，提供网格与列表、实际页面缩略图和 18 套医疗演示 | pages/frontend-style.html、pages/css/atlas.css、css/entry.css、pages/css/frontend-doccure.css、pages/js/frontend-library.js、pages/js/frontend-doccure.js、pages/js/frontend-doccure-css.js、images/library/stack.svg、images/sky/plane.svg、images/library/finance.jpg、images/library/spec.jpg、images/library/ERP.jpg、images/library/CRM.jpg、images/library/SOP.jpg、images/library/BI.jpg、images/library/OA.jpg、images/library/FIN.jpg | docs/design/pages/10-frontend-style.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立规范库入口文档基线：8 个类目、一页一色、搜索与三类筛选、纯 CSS 缩略图；代码未改动 | — | `docs/design/pages/10-frontend-style.md` | Agent |

## 12. 金融类（设计规范）

页面文档：[11-frontend-finance.md](design/pages/11-frontend-finance.md) · 文件：`pages/frontend-finance.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 墨绿与金色金融材质室，五套皮肤与账户、票据两种组件 | pages/frontend-finance.html、pages/css/atlas.css | docs/design/pages/11-frontend-finance.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立金融类文档基线：5 套皮肤、九组组件规范、票据存根与确认流程；代码未改动 | — | `docs/design/pages/11-frontend-finance.md` | Agent |

## 13. 系统级规范

页面文档：[12-frontend-spec.md](design/pages/12-frontend-spec.md) · 文件：`pages/frontend-spec.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 工作台新增按钮状态、可用性检查、JSON 导入与 React、Vue 组件示例 | pages/frontend-spec.html、pages/css/playground.css、pages/js/playground.js | docs/design/pages/12-frontend-spec.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 设计工作台新增六套风格、排版与曲线、拖放布局、检查、收藏和 JSON 令牌 | pages/frontend-spec.html、pages/css/playground.css、pages/js/playground.js | docs/design/pages/12-frontend-spec.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 新增主题、组件和动效工作台，支持设备预览、对比、源码下载与提示词 | pages/frontend-spec.html、pages/css/playground.css、pages/js/playground.js | docs/design/pages/12-frontend-spec.md、docs/design/README.md | Codex |
| 2026-12-16 | 重构 | 设计令牌调试台新增参数复位，保留实时预览、复制与 13 节规范 | pages/frontend-spec.html、pages/css/atlas.css、pages/js/frontend-token-lab.js、images/library/stack.svg | docs/design/pages/12-frontend-spec.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立系统级规范基线：令牌实验台、13 节目录、6 个页面范式入口、弹层与命令面板；代码未改动 | — | `docs/design/pages/12-frontend-spec.md` | Agent |

## 14. ERP 进销存（设计规范）

页面文档：[13-frontend-erp.md](design/pages/13-frontend-erp.md) · 文件：`pages/frontend-ERP.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 采购台增加采购趋势线与库存矩阵分色，支持 Ctrl + K 模块跳转和地址栏历史 | pages/frontend-ERP.html、pages/css/studio.css、pages/js/frontend-core.js、pages/js/frontend-experience.js | docs/design/pages/13-frontend-erp.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立 ERP 文档基线：工作空间 + 11 个业务页、工业绿/琥珀视觉、库位矩阵与异常队列；代码未改动 | — | `docs/design/pages/13-frontend-erp.md` | Agent |

## 15. CRM 销售（设计规范）

页面文档：[14-frontend-crm.md](design/pages/14-frontend-crm.md) · 文件：`pages/frontend-CRM.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 销售空间按商机阶段分色，显示商机总额与推进操作，支持 Ctrl + K 模块跳转和地址栏历史 | pages/frontend-CRM.html、pages/css/studio.css、pages/js/frontend-core.js、pages/js/frontend-experience.js | docs/design/pages/14-frontend-crm.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立 CRM 文档基线：工作空间 + 7 个业务页、紫色画布、三阶段商机看板与金额联动；代码未改动 | — | `docs/design/pages/14-frontend-crm.md` | Agent |

## 16. SOP 流程（设计规范）

页面文档：[15-frontend-sop.md](design/pages/15-frontend-sop.md) · 文件：`pages/frontend-SOP.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 流程手册采用纸张分栏并突出清单完成状态，支持 Ctrl + K 模块跳转和地址栏历史 | pages/frontend-SOP.html、pages/css/studio.css、pages/js/frontend-core.js、pages/js/frontend-experience.js | docs/design/pages/15-frontend-sop.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立 SOP 文档基线：工作空间 + 6 个业务页、纸张手册、检查清单驱动进度；代码未改动 | — | `docs/design/pages/15-frontend-sop.md` | Agent |

## 17. BI 经营分析（设计规范）

页面文档：[16-frontend-bi.md](design/pages/16-frontend-bi.md) · 文件：`pages/frontend-BI.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 经营观测台使用深蓝画布、趋势图和渠道环图，支持 Ctrl + K 模块跳转和地址栏历史 | pages/frontend-BI.html、pages/css/studio.css、pages/js/frontend-core.js、pages/js/frontend-experience.js | docs/design/pages/16-frontend-bi.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立 BI 文档基线：工作空间 + 6 个业务页、深色观测台、时段/渠道筛选联动图表；代码未改动 | — | `docs/design/pages/16-frontend-bi.md` | Agent |

## 18. HR / OA 审批（设计规范）

页面文档：[17-frontend-oa.md](design/pages/17-frontend-oa.md) · 文件：`pages/frontend-OA.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 审批收件箱突出当前申请、金额与审批进度，支持 Ctrl + K 模块跳转和地址栏历史 | pages/frontend-OA.html、pages/css/studio.css、pages/js/frontend-core.js、pages/js/frontend-experience.js | docs/design/pages/17-frontend-oa.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立 OA 文档基线：工作空间 + 6 个业务页、暖色收件箱、审批时间线与状态联动；代码未改动 | — | `docs/design/pages/17-frontend-oa.md` | Agent |

## 19. 财务 / 费控（设计规范）

页面文档：[18-frontend-fin.md](design/pages/18-frontend-fin.md) · 文件：`pages/frontend-FIN.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 重构 | 资金账簿采用墨绿余额栏和纸面凭证，分栏显示借贷信息，支持 Ctrl + K 模块跳转和地址栏历史 | pages/frontend-FIN.html、pages/css/studio.css、pages/js/frontend-core.js、pages/js/frontend-experience.js | docs/design/pages/18-frontend-fin.md、docs/design/README.md | Codex |
| 2026-10-24 | 文档 | 建立财务文档基线：工作空间 + 6 个业务页、墨绿账簿、凭证索引联动借贷明细；代码未改动 | — | `docs/design/pages/18-frontend-fin.md` | Agent |

---

## 20. 语义空间

页面文档：[19-semantic-space.md](design/pages/19-semantic-space.md) · 文件：`pages/semantic-space.html`

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 内容小屋增加画质档位、旅行中心及站内搜索，同步分享卡片与标准地址 | pages/semantic-space.html、js/semantic-engine.js、script/quality.js、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/19-semantic-space.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 技术探访第 2 站和小岛漫游第 3 站，分别引导检索和拆解 | pages/semantic-space.html、css/guide.css、script/guide.js、images/sky/guide.svg | docs/design/pages/19-semantic-space.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 小屋接入镜头转场，页脚可打开知识图谱 | pages/semantic-space.html、css/life.css、script/life.js | docs/design/pages/19-semantic-space.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 小屋顶栏增加知识群岛入口，原有拆解与检索继续可用 | pages/semantic-space.html | docs/design/pages/19-semantic-space.md、docs/design/README.md | Codex |
| 2026-12-16 | 重构 | Three.js 知识岛增加地形、松树、栈桥、昼夜照明和三种视角，修复标注开关 | pages/semantic-space.html、css/semantic-space.css、js/semantic-engine.js、js/semantic-space.js | docs/design/pages/19-semantic-space.md、docs/design/README.md | Codex |
| 2026-12-16 | 修复 | 适配新版项目卡，将 7 个项目和 35 条笔记生成 83 段，详情直达原文，修复首次预设覆盖查询 | pages/semantic-space.html、script/build-semantic-space.py、data/semantic-space/space.js、data/semantic-space/space.json、js/semantic-space.js、images/sky/plane.svg | docs/design/pages/19-semantic-space.md、docs/design/README.md | Codex |
| 2026-10-27 | 修改 | 删除「这间屋子是怎么盖起来的」整块方法说明：四步管线（CHUNK / VECTORIZE / BUILD / ASSEMBLE）、参数说明（整屋外形、拆解位移、展台规格、发光规则、材质与光源、性能策略）与「边界与取舍」列表全部移除，对应 `.ss-method` / `.ss-steps` / `.ss-step` / `.ss-spec` / `.ss-limits` 样式与媒体查询一并清理；页脚加 `margin-top: 44px` 补上原先由该方法区块提供的间距。三维小屋、检索与上下文装配不受影响 | `pages/semantic-space.html`、`css/semantic-space.css` | `docs/design/pages/19-semantic-space.md`（区块表、布局、修改须知） | Agent |
| 2026-10-26 | 重构 | 三维主体从「内容书架」改为「可拆解的内容小屋」：程序化生成基座 / 地板 / 玻璃四壁 / 双坡屋顶 / 烟囱 5 个结构壳，屋内 7 个主题展台各配专属形态（机器人、控制台、蓝图桌、机柜、小工厂、数据塔、货箱）。拆解按层位移，屋顶底面 2.64 始终高于展台顶 2.21，解决原先书本穿模。新增左下常驻部件清单、右侧部件详情（含形态 / 参数 / 所属片段）、参数说明区块；全站改深色科技底，命中按 `0.6 + 归一化分数 × 3.4` 发光。相机取景改解析法（逐真实子包围盒投影），修掉 `D2R` 未定义与联合 AABB 幽灵角导致的取景过远 | `pages/semantic-space.html`、`css/semantic-space.css`、`js/semantic-space.js`、`js/semantic-engine.js` | `docs/design/pages/19-semantic-space.md` | Agent |
| 2026-10-25 | 新增 | 新建「语义空间」页：41 份语料切成 78 个片段，TF-IDF + SVD 降维到 3 维，Three.js 点云 + 自写轨道相机；12 个预设问题走离线向量、自由输入走 BM25，含上下文预算装配、片段详情、SVG 平面降级与键盘操作。新增离线管线 `script/build-semantic-space.py` 与产物 `data/semantic-space/space.js`，vendor Three.js r149 | `pages/semantic-space.html`、`css/semantic-space.css`、`js/semantic-space.js`、`js/vendor/three/three.min.js`、`data/semantic-space/space.js`、`data/semantic-space/space.json`、`script/build-semantic-space.py`、`index.html` | `docs/design/pages/19-semantic-space.md`、`docs/design/README.md` | Agent |

---

## 21. 知识群岛

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 知识群岛增加画质档位、旅行中心、站内搜索与星空邮局直达，同步分享卡片与标准地址 | pages/islands.html、js/voyage.js、script/quality.js、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/20-islands.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 小岛漫游第 4 站，提示夜航与漂流瓶，支持结束游览 | pages/islands.html、css/guide.css、script/guide.js、images/sky/guide.svg | docs/design/pages/20-islands.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 增加海洋动物、航海志、纪念品、明信片与时光邮局 | pages/islands.html、css/life.css、script/life.js、script/island-ui.js、css/voyage.css、js/voyage.js、js/logbook.js | docs/design/pages/20-islands.md、docs/design/README.md | Codex |
| 2026-12-16 | 新增 | 六座 Three.js 小岛支持航行、夜航、隐藏坐标和无 WebGL 的简易航线图 | pages/islands.html、css/voyage.css、js/voyage.js、css/island-ui.css、script/island-ui.js、images/sky/mark.svg | docs/design/pages/20-islands.md、docs/design/README.md | Codex |

---

## 22. 此刻 · Now

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 此刻页同步上线内容，阅读记录为空时单列推荐阅读，同步分享卡片与标准地址 | pages/now.html、script/now.js、data/now.js、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/21-now.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 初次来访第 5 站，查看近况后可换线或回首页 | pages/now.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/21-now.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 近况页同步新导航与文章搜索，支持橘猫阅读陪伴 | pages/now.html、css/life.css、script/life.js、script/island-ui.js、script/sky.js | docs/design/pages/21-now.md、docs/design/README.md | Codex |
| 2026-12-16 | 新增 | 近况、年度目标与更新日志，可编辑本机副本和导出公开数据 | pages/now.html、css/now.css、script/now.js、data/now.js、images/sky/desk.svg、css/island-ui.css、script/island-ui.js、images/sky/mark.svg | docs/design/pages/21-now.md、docs/design/README.md | Codex |

---

## 23. 海湾工作室

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 海湾工作室支持自动、省电与精细画质，进入地图和旅行纪念册，同步分享卡片与标准地址 | pages/room.html、script/room.js、script/quality.js、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/22-room.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 小岛漫游第 1 站，引导体验窗户、橘猫与知识图谱 | pages/room.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/22-room.md、docs/design/README.md | Codex |
| 2026-12-16 | 新增 | 在三维房间里探索九个物件，切换昼夜、旋转视角和玩接信游戏 | pages/room.html、css/room.css、script/room.js、css/life.css、script/life.js、script/island-ui.js、script/sky.js | docs/design/pages/22-room.md、docs/design/README.md | Codex |

---

## 24. 项目模拟器

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 七个实验支持预设、执行日志、数据流与结果对比，自动项目可调速和回放，同步分享卡片与标准地址 | pages/cases.html、script/cases.js、css/cases.css、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/23-cases.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 初次来访第 3 站进入跨境 ERP，技术探访第 1 站进入 AI 助手 | pages/cases.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/23-cases.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 智能家居、材料分析、AI 助手和商品上架点击后自动推进并显示中间结果，重置或切换项目可中断，业务协作保留手动操作 | script/cases.js、css/cases.css | docs/design/pages/23-cases.md、docs/design/README.md | Codex |
| 2026-12-16 | 新增 | 七个独立的本机业务演示，支持调整输入、观察结果及回到案例 | pages/cases.html、css/cases.css、script/cases.js、css/life.css、script/life.js、script/island-ui.js、script/sky.js | docs/design/pages/23-cases.md、docs/design/README.md | Codex |

---

## 25. 快速了解我

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 三分钟招聘官专线分为五站，代表项目可展开，保留完整打印简历，同步分享卡片与标准地址 | pages/profile.html、css/profile.css、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/24-profile.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 初次来访第 1 站，读完个人与项目速览可前往项目演示 | pages/profile.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/24-profile.md、docs/design/README.md | Codex |
| 2026-12-16 | 新增 | 简历速览、工程技能树、七个案例和打印版 | pages/profile.html、css/profile.css、script/profile.js、css/life.css、script/life.js、script/island-ui.js、script/sky.js | docs/design/pages/24-profile.md、docs/design/README.md | Codex |

---

## 26. 技术专栏

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 修改 | 数字花园提供年份、收藏、历史、续读、代码复制、引用和 RSS，同步分享卡片与标准地址 | pages/journal.html、script/journal.js、css/journal.css、script/build-island.mjs、data/semantic-space/space.js、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/25-journal.md、docs/design/README.md | Codex |
| 2026-12-16 | 修改 | 游客导航 · 三条路线分别进入核算复盘、小屋手记和知识图谱，专注阅读时隐藏导览 | pages/journal.html、css/guide.css、script/guide.js、images/sky/guide.svg、css/life.css | docs/design/pages/25-journal.md、docs/design/README.md | Codex |
| 2026-12-16 | 新增 | 五篇工程手记、阅读进度和关联 47 份内容的可交互知识图谱 | pages/journal.html、css/journal.css、script/journal.js、images/essays/erp.jpg、images/essays/video.jpg、images/essays/listing.jpg、images/essays/house.jpg、images/essays/island.jpg、css/life.css、script/life.js、script/island-ui.js、script/sky.js | docs/design/pages/25-journal.md、docs/design/README.md | Codex |

---

## 27. 从 30 分钟到 3.5 分钟，一次 ERP 核算的重建

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 新增 | 面对一套没有源码、没有文档的跨境系统，我先追踪一笔账如何变成一张报表。真正耗时的部分藏在按下核算按钮之前。 | pages/essay-erp.html、images/essays/erp.jpg、script/journal.js、css/journal.css、data/semantic-space/space.js、script/build-island.mjs、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/26-essay-erp.md、docs/design/README.md | Codex |

---

## 28. AI 视频生成，怎样让一批任务跑完

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 新增 | 当多个生成服务共用一个工作台，进度条背后需要回答三个问题。谁在等待、谁在运行、哪一条值得重试？ | pages/essay-video.html、images/essays/video.jpg、script/journal.js、css/journal.css、data/semantic-space/space.js、script/build-island.mjs、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/27-essay-video.md、docs/design/README.md | Codex |

---

## 29. 同一件商品，怎样走向三个不同的渠道

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 新增 | 把商品维护和渠道校验分开，一件棉衫就能讲清多平台上架时值得保留的差异。 | pages/essay-listing.html、images/essays/listing.jpg、script/journal.js、css/journal.css、data/semantic-space/space.js、script/build-island.mjs、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/28-essay-listing.md、docs/design/README.md | Codex |

---

## 30. 把 83 个片段装进一间可以拆开的房子

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 新增 | 一间内容小屋既能解释资料来自哪里，也能让人看到检索结果为什么有些进了上下文，有些留在门外。 | pages/essay-house.html、images/essays/house.jpg、script/journal.js、css/journal.css、data/semantic-space/space.js、script/build-island.mjs、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/29-essay-house.md、docs/design/README.md | Codex |

---

## 31. 在静态博客里搭一座会变天的岛

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 新增 | 从海湾第一缕晨光，到工作室亮起的小灯。把时间、空间和浏览习惯交给几个彼此独立的状态。 | pages/essay-island.html、images/essays/island.jpg、script/journal.js、css/journal.css、data/semantic-space/space.js、script/build-island.mjs、css/isle.css、script/isle.js、data/posts.js、script/sky.js、script/guide.js、css/guide.css、script/life.js、script/island-ui.js、manifest.webmanifest、images/sky/app-192.png、images/sky/app-512.png、feed.xml、sw.js、offline-assets.js | docs/design/pages/30-essay-island.md、docs/design/README.md | Codex |

---

## 32. 迷路小岛

| 日期 | 类型 | 变更内容 | 影响文件 | 同步文档 | 记录人 |
| --- | --- | --- | --- | --- | --- |
| 2026-12-16 | 新增 | 未找到页面或离线未缓存时，引导返回首页与离线书架。 | 404.html、images/sky/guide.svg、images/sky/mark.svg、sw.js、offline-assets.js | docs/design/pages/31-404.md、docs/design/README.md | Codex |

---

## 33. 示例：一次合格的变更记录

需求：把首页首屏主按钮文案从「探索项目案例」改为「查看项目作品」。

1. 改代码：`index.html` 第 49 行 `.btn-primary` 文案。
2. 改页面文档：`docs/design/pages/01-home.md` 第 7 节「按钮与入口」同步文案。
3. 记变更：在「2. 首页」表格最上方插入：

| 2026-11-02 | 修改 | 首屏主 CTA 文案改为「查看项目作品」，锚点不变 | `index.html` | `docs/design/pages/01-home.md` | 你的名字 |

4. 若该改动影响多个页面（例如导航入口统一改名），在每个受影响页面小节各记一条，并在总览加一行汇总。
