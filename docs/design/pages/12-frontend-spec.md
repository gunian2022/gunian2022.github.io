# 系统级规范 · pages/frontend-spec.html

> 一套令牌撑起整个后台：先动手调圆角、密度、强调色看组件变化，再进入 13 节规范查阅完整状态与页面范式。

---

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 本地收藏 | bayson.design，浏览器存储与 JSON 令牌下载 |
| 工作台 | pages/css/playground.css、pages/js/playground.js，内置演示订单 |
| 页面文件 | [`pages/frontend-spec.html`](../../../pages/frontend-spec.html)（约 900 行，13 节规范内联） |
| 线上路径 | `/pages/frontend-spec.html` |
| 页面类型 | 设计系统规范页（设计工作台 + 令牌实验台 + 文档覆盖层） |
| `<title>` | 系统级规范 · 前端设计规范库 |
| 样式文件 | [`pages/css/frontend-base.css`](../../../pages/css/frontend-base.css)（`.sy-scope` 令牌与组件）、[`pages/css/frontend-spec.css`](../../../pages/css/frontend-spec.css) |
| 脚本文件 | [`pages/js/frontend-spec.js`](../../../pages/js/frontend-spec.js)（目录、弹层、Toast）、[`pages/js/frontend-token-lab.js`](../../../pages/js/frontend-token-lab.js)（令牌实验台） |
| 依赖资源 | 无图片；示例全部用 HTML/CSS/SVG 拼装 |
| 数据来源 | 静态；实验台状态只存在当前页面 |
| 访问控制 | 无（从规范库密码门进入） |
| 相关资源 | `pages/css/atlas.css`、`images/library/stack.svg` |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

- **给谁看**：要落地一套企业级后台的人；需要知道「一个变量改动会影响哪些组件」。
- **核心任务**：亲手调 `圆角 / 密度 / 强调色`，观察组件实时响应；再按 13 节目录查令牌、按钮、输入、反馈、表格与七类页面范式。
- **设计观点**：规范不是文档，是可操作的变量与可复用的类。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 站点头 | `.fa-top` | 返回规范库、品牌「系统级组件规范」、紫色 `S` 标 | 第 11–14 行 |
| 2 | 首屏 | `.spec-intro` | 眉题、标题「组件与设计令牌」、说明 | 第 16 行 |
| 3 | 设计工作台 | #playground | 六种风格、参数、排序、设备、预览、检查、收藏和导出 | #tokens 之前 |
| 4 | 令牌实验台 | `.spec-lab` | 圆角滑杆、密度（紧凑 / 舒展）、强调色（苔绿 / 鸢尾蓝 / 灰紫）、CSS 输出、复制按钮 | 第 17 行 |
| 5 | 实时预览 | `.spec-live-surface` `#specLive` | 一张会随令牌变化的组件卡 | 第 17 行 |
| 6 | 系统入口 | `.spec-systems` | 6 个页面范式链接（ERP / CRM / SOP / BI / OA / FIN） | 第 18 行 |
| 7 | 规范入口卡 | `.sy-entry` `#syEntry` | 一张卡概括 13 节，点击打开覆盖层 | 第 19–57 行 |
| 8 | 规范覆盖层 | `#syOverlay` `.sy-overlay-panel` | 左侧 13 节目录 + 右侧详情 | 第 61 行起 |
| 9 | 弹层组件 | `#veil` `#modal` `#drawer` `#cmdk` | 遮罩、弹窗、抽屉、命令面板 | 后半 |
| 10 | Toast | `.sy-toast` | 操作反馈 | 后半 |
| 11 | 交互预览与导入 | #pgState、#pgFile | 状态、用法和组件示例 | #playground 内 |

## 4. 布局

- 工作台顶部是横向风格选择器，左栏按需展开字体、排序和动效曲线。右侧有对比度、网格与宽度检查。
- 桌面左侧 275px 参数栏，右侧为可缩放的预览。窄屏上下排列，对比时原版本在前。
- **容器**：`.spec-main` `max-width: 1340px`，左右 28px，顶部 48px。
- **实验台**：`.spec-lab` 两栏 `minmax(250px,.8fr) / minmax(0,1.5fr)`；左控制、右预览。
- **预览卡**：`width: min(410px, 100%)`，随圆角 / 间距变量变化。
- **系统入口**：`.spec-systems` 三列网格（≤ 1000px 两列，≤ 760px 单列），每格「编号 + 名称」。
- **覆盖层**：全屏 `.sy-overlay`；内部左目录 240px、右详情自适应，最大宽约 1240px；目录可滚动。
- **断点**：≤ 1000px 实验台单栏、系统入口两列；≤ 760px 系统入口单列、覆盖层目录收起为顶部横条。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 检查反馈 | .pg-audit | #285c67 |
| 工作台 | --pg-soft、--pg-line、--pg-note | #f1f2ff、#dde1f1、#53627f |
| 页面底色 | `body` | `#fdfef9` 系浅米白 |
| 主色 | `--primary` | `#476658`（苔绿） |
| 主色弱底 | `--primary-weak` | `#e6ebe1` |
| 实验台强调 | `--lab-accent` | `#476658`（可切 `#465db2` / `#8761a5`） |
| 实验台圆角 | `--lab-radius` | `12px`（可调 0–24） |
| 实验台密度 | `--lab-gap` | `12px` / `20px` |
| 入口卡 | `.sy-entry` | 深绿 `#1c322a` + 米白字 |
| 覆盖层纸面 | `.sy-overlay-panel` | `#fdfef9` |
| 描边 | `#dce1d3` / `#d9dece` | 浅橄榄灰 |
| 企业级令牌 | `.sy-scope` | 见 [design/README.md](../README.md) 第 4.3 节 |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 首屏 `h1` | `clamp(30px, 3.6vw, 48px)` / 500 | 两行，字距 -.05em |
| 规范标题 | 24–32px / 650 | |
| 正文 | 13–14px / 400 | 系统无衬线 |
| 令牌名 / CSS | `--mono` 12px | 等宽 |
| 色板标签 | 11px | |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 实验台圆角 | 14px |
| 预览卡圆角 | 变量 `--lab-radius` |
| 覆盖层圆角 | 18px |
| 详情分组间距 | 24–32px |
| 令牌间距 | `--s1…--s9`（4→56px） |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 缓动 | #pgEase | 自然、弹簧或自定义控制点，应用到预览和导出 |
| 演示动效 | #pgMotion、#pgSpeed、#pgReplay | 上移、进度、缩放、滚动、点击、无动画，100–1500ms |
| 令牌变化 | 拖动滑杆 / 选密度 / 选色 | 预览卡圆角、间距、强调色实时过渡 |
| 覆盖层 | 点击入口卡 | 全屏展开，目录切换详情 |
| 弹层 | 打开 modal / drawer / cmdk | 遮罩淡入，焦点进入 |
| Toast | 保存 / 复制 | 底部浮出 2 秒 |
| 减弱动效 | `prefers-reduced-motion` | 关闭过渡 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 交互与导出 | pages/js/playground.js、#pgState | 工作台新增按钮状态、可用性检查、JSON 导入与 React、Vue 组件示例 |
| 风格与排版 | themes、skins、fonts | 六种风格、字号与标题比例 |
| 排序与收藏 | arrange()、restore() | 组件排序和本地方案还原 |
| 设计检查 | inspect() | 文字与背景对比、4px 网格、预览宽度 |
| 组件预览 | #pgNew、#pgOld、build() | 看板、按钮、表单、表格、弹窗，共用可下载的代码 |
| 导出 | #pgCode、exportView() | 提示词、分段源码、JSON 令牌及完整 HTML |
| 参数复位 | `#specReset` | 设计令牌调试台新增参数复位，保留实时预览、复制与 13 节规范 |
| 站点头 | `.fa-top` `.fa-home` `.fa-brand` `.fa-logo` | 返回与品牌 |
| 首屏 | `.spec-intro` | 标题与说明 |
| 实验台 | `.spec-controls` `#specRadius` `[data-lab-density]` `.spec-color` `#specTokenCode` `#specCopyTokens` | 圆角 / 密度 / 强调色 / CSS 输出 |
| 实时预览 | `#specLive` `.spec-live-top` `.spec-live-list` `#specPreviewAction` | 组件随令牌变化 |
| 系统入口 | `.spec-systems a` | 6 个页面范式 |
| 规范入口卡 | `.sy-entry` `.sy-entry-preview` `.sy-entry-go` | 13 节概览 |
| 覆盖层 | `#syOverlay` `.sy-ov-head` `.sy-doc-nav` `.sy-nav-item` `.sy-detail` | 目录 + 详情 |
| 令牌展示 | `.sy-spec-grid` `.sy-swatch-row` `.sy-swatch-item` `.sy-type-row` | 色板、字阶 |
| 组件规范 | `.sy-btn` `.sy-input` `.sy-table` `.sy-modal` `.sy-drawer` `.sy-toast` `.sy-cmdk` | 见 `frontend-base.css` |
| 弹层 | `#veil` `#modal` `#drawer` `#cmdk` | 打开 / 关闭 / 焦点回收 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 参数 | 高度、按钮状态与文案 | #pgHeight、#pgState、#pgAction | 同步预览及用法 | 工作台 |
| 方案 | 导入 JSON、React、Vue | #pgImport、#pgFile、#pgTypes | 加载方案或查看组件代码 | #pgCode、预览区 |
| 配色 | 复制品牌渐变 | #pgGradient | 复制 CSS 渐变 | 剪贴板 |
| 风格库 | 极简、玻璃、科技、杂志、复古、像素 | #pgPresets | 应用主题 | 当前预览 |
| 排序 | 上下箭头 | #pgOrder | 移动组件，支持拖动 | 工作台 |
| 收藏 | 保存方案、应用、移除 | .pg-favs | 管理本机收藏 | 当前浏览器 |
| 导出 | JSON 令牌、下载 JSON | #pgJson、#pgTypes | 复制或保存 | 本地文件 |
| 工作台 | 重置、重播动效 | #pgReset、#pgReplay | 恢复参数或重建预览 | 本页 |
| 预览 | 电脑、平板、手机 | [data-size] | 切换 1200、768、390px | 预览区 |
| 对比 | 固定当前版本 A、对比初始设计 | #pgPin、#pgCompare | 保存快照、切换对比 | #pgFrames |
| 导出 | 代码与 AI 提示词 | #pgExport | 切换提示词与代码 | #pgCode |
| 输出 | 复制内容、下载完整 HTML | #pgCopy、#pgSave | 复制当前内容或保存完整演示 | 剪贴板或本地文件 |
| 参数复位 | 恢复默认 | `#specReset` | 恢复 12px 圆角、12px 间距及默认强调色 | 本页 |
| 返回规范库 | ← | `.fa-home` | 跳转 | `frontend-style.html` |
| 圆角 | 圆角 0–24px | `#specRadius` | 改变预览圆角 | 本页 |
| 密度 | 紧凑 / 舒展 | `[data-lab-density="12"/"20"]` | 改变间距 | 本页 |
| 强调色 | 苔绿色 / 鸢尾蓝 / 灰紫色 | `.spec-color` | 改变强调色 | 本页 |
| 复制令牌 | 复制这组 CSS 令牌 ↗ | `#specCopyTokens` | 复制 CSS 变量 | 剪贴板 |
| 预览按钮 | 选择这套风格 | `#specPreviewAction` | 切换选中态 | 本页 |
| 页面范式 | 工业工作台 / 销售画布 / 纸张手册 / 数据观测台 / 审批收件箱 / 资金账簿 | `.spec-systems a` | 跳转 | 对应 `frontend-*.html` |
| 打开规范 | 点击入口卡 | `#syEntry` | 打开覆盖层 | `#syOverlay` |
| 目录 | A1–A13 | `.sy-nav-item` | 切换详情 | 本页 |
| 关闭 | ✕ | `#syClose` | 关闭覆盖层 | 本页 |
| 弹层 | 打开 modal / drawer / cmdk | `[data-open]` | 演示弹层 | 本页 |

## 8. 交互与状态

- 选择交互状态后重建预览。导入前校验颜色、枚举、参数范围及组件顺序。导出的 Vue、React 是组件示例，完整页面预览使用原生 HTML、CSS 和 JavaScript。
- 设备预览通过消息仅反馈宽度是否溢出。主页面校验消息来源。色彩检查比较三组文字与底色，排序提供按钮替代。
- 选择主色、深色、间距、圆角、布局与动效后立即刷新当前预览，已固定版本保持原样。示例表单就地反馈。提示词由本地模板生成。
- **令牌实验台**：`frontend-token-lab.js` 把圆角、密度、强调色写入 CSS 变量，并同步 `#specTokenCode` 的 CSS 文本；复制按钮复制这段令牌。
- **目录切换**：`frontend-spec.js` 按 `data-sy` 切换 `data-sy-panel`，当前项 `aria-current="true"`。
- **弹层**：modal / drawer / cmdk 共用 `#veil`，Esc 关闭最上层，关闭后焦点回到触发元素。
- **命令面板**：`#cmdk` 支持输入过滤与方向键选择。
- **Toast**：保存草稿、复制等操作给出 2 秒提示。
- **无障碍**：覆盖层 `role="dialog"` + `aria-modal`；焦点进入弹层；目录按钮可键盘操作。

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≥761px | 参数栏最大 925px，超出滚动 |
| ≤760px | 高级参数折叠区独占一行，默认 390px 预览 |
| ≤1050px | 参数栏 245px，两个版本上下排 |
| ≤760px | 参数区移到顶部，设备按钮可换行 |
| `max-width: 1000px` | 实验台单栏，预览卡居中 |
| `max-width: 760px` | 系统入口两列；覆盖层目录变为顶部横条，详情全宽 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 交互与导出 | pages/js/playground.js、#pgState |
| 风格、字体、动效 | pages/js/playground.js 中 themes、skins、fonts、easing |
| 演示组件和下载代码 | pages/js/playground.js 的 panels、demo()、build() 和 exportView() |
| 首屏标题 / 说明 | `.spec-intro` |
| 实验台可调范围 / 默认值 | `frontend-token-lab.js` 与 `#specRadius` 的 `min/max/value` |
| 可选强调色 | `.spec-color` 的 `data-lab-color` 与 `--choice` |
| 13 节目录 | `.sy-doc-nav` 与对应 `.sy-detail[data-sy-panel]` |
| 令牌值 | `frontend-base.css` 的 `.sy-scope` |
| 系统入口 | `.spec-systems` 的 6 个链接 |
| 弹层示例 | `#modal` / `#drawer` / `#cmdk` |

## 11. 修改须知

- 导出示例需同步组件状态、转义文本和导入字段校验，保持旧方案可用。
- iframe 仅开放脚本和表单权限，保留跨源隔离。演示不得外发数据。改动后验证独立下载页、表单、弹窗和减少动态效果。
- **关联文件**：`pages/css/frontend-base.css`、`pages/css/frontend-spec.css`、`pages/js/frontend-spec.js`、`pages/js/frontend-token-lab.js`。
- **令牌是单一事实来源**：组件只允许引用 `.sy-scope` 变量，禁止在 spec 页写死新色值。
- **13 节必须与目录一致**：新增 / 删除一节要同时改目录、面板、`data-sy`，并更新「13 节」文案。
- **实验台是演示**：不要把它接到真实主题系统；它只改当前预览卡。
- **必须同步**：本文件 + [`docs/change.md`](../../change.md) 的「系统级规范」章节；令牌变化同步 `docs/design/README.md` 第 4.3 节。
