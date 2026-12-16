# 小工具 · pages/tool.html

> 日常开发小工具工作台：一个页面装下 16 个工具，左侧选工具、右侧即开即用，在线翻译涉及网络请求。

---

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 扩展脚本 | js/extra-tools.js |
| 分享信息 | head 中的 canonical、Open Graph 和大图卡片，正式地址忽略导览参数 |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 场景交互 | css/life.css、script/life.js，本地保存偏好和橘猫状态 |
| 群岛交互 | css/island-ui.css、script/island-ui.js、images/sky/mark.svg |
| 页面文件 | [`pages/tool.html`](../../../pages/tool.html) |
| 线上路径 | `/pages/tool.html` |
| 页面类型 | 工具工作台（单页多工具切换） |
| `<title>` | 小工具 · 工具工作台 \| 陈柏贤 |
| 样式文件 | [`css/tool.css`](../../../css/tool.css)、[`css/studio.css`](../../../css/studio.css)、[`css/tool-workbench.css`](../../../css/tool-workbench.css)、[公共主题](../../../css/sky.css) |
| 脚本文件 | [`script/studio.js`](../../../script/studio.js)（复制 / 提示）、[`js/vendor/marked.min.js`](../../../js/vendor/marked.min.js)（Markdown 渲染）、[`js/mermaid-loader.js`](../../../js/mermaid-loader.js)（ER 图）、[`js/tool.js`](../../../js/tool.js)（工具逻辑）、[`js/tool-workbench.js`](../../../js/tool-workbench.js)（工作台切换）、[公共交互](../../../script/sky.js) |
| 依赖资源 | Markdown / ER 图由本地 JS 渲染，共用 images/sky/plane.svg 与 fonts/outfit.woff2 |
| 数据来源 | 在线翻译向 MyMemory 请求译文。其他文本工具本地处理，localStorage 记住上次使用的工具与主题 |
| 访问控制 | 无 |
| 相关资源 | `images/sky/tool.svg` |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

- **给谁看**：自己与同行，处理「临时要格式化一段 JSON / 转个编码 / 画个关系图」的碎片需求。
- **核心任务**：不装软件、不跳站点，在浏览器里完成 8 类高频操作；除在线翻译等网络功能外，本地处理文本。
- **设计取向**：工作台（studio）风格，工具是卡片，但同一时刻只展开一个，避免页面过载。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 跳转链接 | `.studio-skip` | 直达工具操作区 | main 前 |
| 2 | 站点头与搜索 | #siteNav、#siteSearch | bayson 首页、栏目、探索、搜索、主题和 GitHub | main 前 |
| 3 | 游客导航 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前后 |
| 4 | 首屏 Hero | `.studio-hero` | 眉题、大标题、说明、工具总数和终端插画 | main 内 |
| 5 | 工作台外壳 | `.tool-workbench` | 左侧栏 + 右侧工具区 | main 内 |
| 6 | 工具侧栏 | `.tool-sidebar` `#toolCount` | 搜索、分类筛选、移动端下拉、16 个工具导航、空态 | main 内 |
| 7 | 工具区 | `#toolWorkspace` `.tools-grid` | 16 张 `.tool-card`，默认展示 JSON | main 内 |
| 8 | JSON 卡 | `#cardJson` | 输入 / 输出双栏、复制、美化、压缩、清空 | main 内 |
| 9 | Markdown 卡 | `#cardMarkdown` | 编辑 / 预览双栏、格式工具条、上传 `.md`、全屏、复制 HTML | main 内 |
| 10 | JSON ↔ YAML 卡 | `#cardYaml` | 双向转换 | main 内 |
| 11 | Base64 卡 | `#cardBase64` | 编码 / 解码 | 后续 |
| 12 | URL 卡 | `#cardUrl` | 编码 / 解码 | 后续 |
| 13 | ER 图卡 | `#cardEr` | 语法输入 → Mermaid 预览 | 后续 |
| 14 | 翻译卡 | `#cardTranslate` | 文本翻译 | 后续 |
| 15 | 录制回放卡 | `#cardRecorder` | 录制 / 回放 / 速度 / 事件列表 | 后续 |
| 16 | 扩展工具 | .xt-box | 时间戳、正则、Cron、差异、树、SQL、样式与图片 | #toolWorkspace |
| 17 | 签名条 | .island-sign | 人物、手写签名、护照与终端 | script/island-ui.js |
| 18 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

- 旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。
- 游览模式在正文前后显示导览条，随页面滚动，弹窗宽度上限 630px。
- 桌面探索菜单双列，窄屏在折叠导航内显示。签名条人物打开橘猫面板。
- 页脚前的签名条采用可换行横排。探索菜单包含知识群岛和此刻，关于我菜单包含成长地图。
- `.shelf-copy` 与 `.shelf-art` 同处封面，右侧 SVG 为装饰。760px 以下正文限宽，标题与操作保留。

- **容器**：`.studio-wrap` `width: min(1160px, 88%)` 居中；首屏为「文案 + 插画」双栏。
- **工作台**：`.tool-workbench` 两栏 `244px + minmax(0,1fr)`，间距 22px；侧栏 `position: sticky; top: 20px`，工具区单列卡片。 侧栏最大高度 calc(100dvh - 40px)，可独立滚动。
- **工具卡**：一张卡占满工具区宽度；卡内用 `.workspace-split` 做输入 / 输出双栏（`1fr 1fr`），窄屏叠成单栏并用「输入 / 结果」切换。
- **侧栏**：标题行、搜索框、分类按钮组、移动端 `<select>`、工具导航列表；导航项为「图标 + 名称 + 分类/序号 + 箭头」四段。
- **断点**：≤ 1000px 缩窄侧栏；≤ 760px 侧栏移到顶部、出现视图切换；≤ 420px 缩小插画。

## 5. 视觉样式

### 5.1 颜色

明暗主题以 [全局色板](../README.md) 为准。下表列出浅色默认值。

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 旅行中心选中项 | --isle-sea | #195ac8 |
| 导览主按钮 | --tour-action | #245feb |
| 场景 | --apricot、--sky-deep | #ec9141、#102a56 |
| 终端与提示 | --bi-code、--bi-mint、--bi-blue | #0a1930、#72edca、#2966ed |
| 页面底色 | --bg-dark | #f7f9fd |
| 卡片 | `--bg-card` | `#ffffff` |
| 主色 | `--primary` | `#2864ee` |
| 辅色 | `--secondary` | `#147a76` |
| 成功 / 危险 / 警告 | `--success` / `--danger` / `--warning` | `#10b981` / `#ef4444` / `#f59e0b` |
| 正文 / 次要 | `--text-primary` / `--text-secondary` | `#152340` / `#53637f` |
| 工作室纸面 | `--paper` / `--card`（studio） | `#f7f9fd` / `#ffffff` |
| 主按钮 | .data-tool-btn.primary | --solid（#2864ee） |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 首屏 `h1` | `clamp(34px,3.9vw,58px)` / 800 | 窄屏缩小到 27–36px |
| 工具标题 `h2` | 20px / 650 | 卡片头 |
| 眉题 `.studio-eyebrow` | 12px / 600，字距 .2em | 分类 / 工作区 |
| 代码 / 文本域 | 13px / 400，等宽 | `--mono` |
| 正文 | 14px / 400，行高 1.7 | 系统无衬线 |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 卡片圆角 | 18px；输入框 10–12px |
| 侧栏圆角 | 20px |
| 卡片内边距 | 20–24px |
| 阴影 | `0 10px 32px rgb(38 78 145 / 8%)` |
| 文本域高度 | 220–320px，可拖拽（`resize: vertical`） |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 页面转场 | 主站内跳转 | 镜头、翻页、开幕或工具旋转，尊重系统与本地偏好 |
| 签名和纸飞机 | 签名进入视口、站内跳转 | 描边后停留，减少动态效果时直接显示 |
| 工具切换 | 点击侧栏 / 下拉 | 旧卡隐藏、新卡淡入；`history.replaceState` 更新 hash |
| 结果更新 | 点击操作按钮 | 输出区 `result-updated` 闪一下 |
| 复制反馈 | 点击复制 | `studio.js` 弹出 toast「已复制」 |
| 卡片悬停 | 鼠标移入 | 侧栏项高亮、箭头位移 |
| 减弱动效 | `prefers-reduced-motion` | 关闭过渡 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 开发工具 | js/extra-tools.js、js/tool-workbench.js | 工具箱新增八项本地工具，支持收藏和最近六项记录 |
| 旅行中心 | #islePanel、Isle.open() | 工具箱新增八项本地工具，支持收藏和最近六项记录 |
| 游客导航 | #tourGuide、preview()、bookmark() | 技术探访第 5 站，可结束游览或更换路线 |
| 小岛偏好与橘猫 | #seasons、#catDialog、.pocket-cat | 调整季节与动效，记录上次访问、投喂、服饰和亲密度 |
| 签名条 | .island-sign、.island-pal | 编程人物与橘猫，点击可获得印章 |
| 旅行护照 | #journal、passport() | 收集九枚印章，提供手机操作入口 |
| 终端 | #baysonTerminal、#termCommand | 本地固定命令、历史和补全 |
| 开发工具箱 | `.tool-nav-item` | 紫色终端与扳手插画，十六个工具共用侧栏和输入面板 |
| 站点头与搜索 | .site-nav、.nav-links、#siteSearch | 主题切换、导航、站内检索 |
| 首屏 | `.studio-hero` `.shelf-copy` `.shelf-art` | 标题、说明、数量 |
| 工作台 | `.tool-workbench` `.tool-sidebar` `.tools-grid` | 两栏骨架 |
| 搜索 | `.studio-search` `#toolSearch` `#clearToolSearch` | 按名称 / 说明过滤 |
| 分类筛选 | `.tool-categories` `[data-category]` | 全部 / 文本 / 数据 / 图表 / 自动化 |
| 移动端选择器 | `.tool-mobile-picker` `#toolSelect` | 窄屏替代侧栏 |
| 工具导航项 | `.tool-nav-item` `[data-tool]` | 图标、名称、分类序号、箭头 |
| 工具卡 | `.tool-card` `.tool-panel-heading` `.panel-symbol` | 标题、说明、符号 |
| 双栏工作区 | `.workspace-split` `.split-first` `.split-second` | 输入 / 输出 |
| 视图切换 | `.workspace-view-switch` | 窄屏「输入 / 结果」 |
| 操作按钮 | `.data-tool-btn` / `.md-btn` / `.btn-primary` | 美化、压缩、清空、复制等 |
| Markdown 工具条 | `.md-controls` `.md-btn` | 粗体、斜体、代码、代码块、上传、全屏 |
| 事件列表 | `.event-list` `.event-item` `.event-type` | 录制回放的事件流 |
| 空态 | `.studio-empty` `#toolEmpty` | 无匹配工具时提示 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 工具 | 时间戳、正则、Cron、文本对比、JSON 树、SQL、CSS 渐变阴影、图片处理 | .xt-box、[data-run] | 转换、查看或复制结果 | 当前工具 |
| 常用 | 收藏、最近 | .xt-star、.tool-sidebar | 标记或快速查找工具 | 本机工具列表 |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 游客导航、当前站序号 | #tourOpen、.tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 导航 | 快速了解我、3D 工作室、项目模拟器、技术专栏、知识图谱 | .nav-group a | 公开页面跳转 | profile.html、room.html、cases.html、journal.html、journal.html#map |
| 偏好 | 小岛偏好 | #journal .journal-actions | 打开 | #seasons |
| 橘猫 | 喂小鱼、摸摸头、换装 | #catDialog | 更新本地状态 | 达到三次互动后可去小游戏 |
| 探索 | 知识群岛、此刻 · Now | .nav-group | 跳转 | islands.html、now.html |
| 人物 | 摸摸旁边的猫 | .island-pal | 互动 | 本页 |
| 签名操作 | 旅行护照、>_ 终端 | .island-sign button | 打开对话框 | #journal、#baysonTerminal |
| 护照 | 像素模式、开发者终端 | #journal button | 切换风格或打开终端 | 本页 |
| 开发工具箱 | 切换工具 | `.tool-nav-item` | 选择当前工作区 | 本页 |
| 返回首页 | bayson、首页 | .nav-logo、.nav-links | 跳转 | ../index.html#top |
| 公共操作 | 搜索本站、明暗模式、展开菜单 | .nav-actions | 打开检索、切换或展开 | 本页 |
| 探索 | 项目演示、小技能、小工具、内容小屋 | .nav-group | 跨页导航 | demo、AI、tool、semantic-space |
| 清除搜索 | 清除 | `#clearToolSearch` | 清空关键词 | 本页 |
| 分类 | 全部 / 文本 / 数据 / 图表 / 自动化 | `[data-category]` | 过滤工具 | 本页 |
| 工具切换 | 16 个工具项 | `.tool-nav-item` | 只显示选中工具 | 本页 `#card…` |
| 空态恢复 | 查看全部工具 | `#resetToolFilters` | 重置筛选 | 本页 |
| JSON | 美化格式 / 压缩 / 清空 / 复制 | `.data-tool-btn` | 格式化、压缩、清空、复制 | 本页 |
| Markdown | B / I / ` / ``` / 上传 / 清空 | `.md-btn` | 插入语法、上传 `.md` | 本页 |
| Markdown | ⛶ 全屏 / 复制 HTML | `.md-btn` | 全屏预览、复制渲染结果 | 本页 |
| YAML | JSON → YAML / YAML → JSON | `.data-tool-btn` | 双向转换 | 本页 |
| Base64 / URL | 编码 / 解码 | `.data-tool-btn` | 编解码 | 本页 |
| ER 图 | 刷新 / 示例 | `#cardEr` 内按钮 | 渲染 Mermaid | 本页 |
| 翻译 | 翻译 | `#cardTranslate` 内按钮 | 调用翻译逻辑 | 本页 |
| 录制 | 开始录制 / 停止 / 回放 / 清空 | `#cardRecorder` 内按钮 | 操作录制与回放 | 本页 |

## 8. 交互与状态

- 收藏与最近使用只保留工具 ID，输入不进入旅行备份。正则在 Worker 中执行，图片转换使用 Canvas，SQL 格式化不执行语句。Cron 采用本地时区与五段格式。 旅行信息只保存在本机，可导出与恢复。
- 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。
- 站内搜索可按标题打开五篇手记。旅行护照内可调整季节、节日和转场偏好。
- 在非输入区域键入 bayson 打开终端。help 查看命令，Tab 补全，上下键回看历史，Esc 关闭。↑↑↓↓←→←→BA 切换像素模式。印章存入 bayson.awards。
- 公共页头支持键盘菜单、Ctrl / Cmd + K 检索以及明暗切换。主题保存在 bayson.theme，跨页检索按需读取同源公开页面。

- **工具选择**：URL hash（`#cardJson`）→ `localStorage` 上次工具 → 默认 JSON，三级回退；切换时 `window.history.replaceState` 更新地址。
- **侧栏显隐**：HTML 里侧栏默认 `hidden`，脚本初始化后移除，避免无 JS 时出现不可用导航。
- **筛选空态**：无匹配时显示 `#toolEmpty`，计数变为 `0 / 8 TOOLS`。
- **视图切换**：窄屏点击「美化 / 编码 / 翻译」等结果类操作后自动切到结果面板；手打输入不切，避免打断。
- **复制**：统一走 `BlogStudio.copy()`，失败时提示手动复制。
- **空态 / 加载态**：Markdown 预览初始显示「👆 在左侧输入 Markdown 即可实时预览」；ER 图有示例数据。
- **无障碍**：`aria-pressed` 标选中分类，`aria-current="page"` 标当前工具，`aria-controls` 关联卡片，跳转链接可键盘直达。

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≥901px | 探索菜单分两列，限制高度 |
| ≤550px、520px、360px | 依次收紧签名、按钮、人物宽度 |
| 1060px / 900px / 760px / 355px | 主容器变为 94%、导航收为菜单、主容器变为 90%、压缩导航间距 |
| max-width: 1000px | 侧栏变为 215px，工具卡内输入和输出纵向排列 |
| `max-width: 760px` | `.workspace-split` 单栏 + 「输入 / 结果」切换；markdown 工具条换行 |
| max-width: 420px | 缩小右侧插画 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 开发工具 | js/extra-tools.js、js/tool-workbench.js |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 技术专栏标题 | script/sky.js 的 stories，和 script/journal.js 同步 |
| 季节与橘猫 | script/life.js 中的 season、draw、meet 与 care |
| 签名、角色、印章与命令 | script/island-ui.js 的 strip、mascot、awards 与 commands |
| 首屏标题 / 说明 / 工具数量 | `.studio-hero`（`08` 需与工具数一致） |
| 新增 / 删除工具 | `#toolWorkspace` 加删 `.tool-card`，同步 `.tool-nav-item`、`#toolSelect`、`#toolCount` |
| 工具说明 / 顺序 | 对应 `.tool-card` 的 `.tool-heading-copy`、`data-category`、导航序号 |
| 分类 | `.tool-categories` 按钮 + 卡片 `data-category` |
| 操作按钮 | 卡片内 `.data-tool-actions` / `.md-controls` |
| 复制提示 | `script/studio.js` 的 toast 文案 |

## 11. 修改须知

- 与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。
- 修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。
- 偏好键沿用 bayson. 前缀，不写入远端。交互保留键盘操作及减少动态效果。
- 签名、终端和护照在九个主导航页与群岛共用。命令只允许静态白名单，保存内容只在本机读取。
- 公共样式和脚本见 css/sky.css、script/sky.js。修改页头时同步首页和其他两个公开内页。

- **关联文件**：`css/tool.css`、`css/studio.css`、`css/tool-workbench.css`、`js/tool.js`、`js/tool-workbench.js`、`script/studio.js`。
- **新增工具必须同步 4 处**：卡片、侧栏导航、移动端 `<select>`、首屏数量；否则筛选 / 切换会不一致。
- **按钮类名**：沿用 `.data-tool-btn`、`.md-btn`、`.studio-pill`；颜色由 `css/tool.css` 变量控制，不要新起按钮体系。
- **本地数据**：只允许 `localStorage` 存「上次工具」与用户主动保存的内容，禁止写入敏感信息。
- **必须同步**：本文件 + [`docs/change.md`](../../change.md) 的「小工具」章节；工具数量变化时同步 `docs/design/README.md` 的页面索引描述。
