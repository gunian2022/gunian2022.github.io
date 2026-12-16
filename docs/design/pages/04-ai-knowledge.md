# 小技能 · 知识手册 · pages/AI.html

> 可搜索、可复制的个人知识手册：6 个主题、35 条笔记，把提示词、代理规则与工作方法留成可复用资产。

---

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 分享信息 | head 中的 canonical、Open Graph 和大图卡片，正式地址忽略导览参数 |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 场景交互 | css/life.css、script/life.js，本地保存偏好和橘猫状态 |
| 群岛交互 | css/island-ui.css、script/island-ui.js、images/sky/mark.svg |
| 页面文件 | [`pages/AI.html`](../../../pages/AI.html) |
| 线上路径 | `/pages/AI.html` |
| 页面类型 | 知识库 / 手册（静态内容 + 前端检索） |
| `<title>` | 小技能 · 知识手册 \| 陈柏贤 |
| 样式文件 | [`css/studio.css`](../../../css/studio.css)、[`css/AI.css`](../../../css/AI.css)、[公共主题](../../../css/sky.css) |
| 脚本文件 | [`script/studio.js`](../../../script/studio.js)（复制、toast）、[`script/AI.js`](../../../script/AI.js)（搜索 / 筛选 / 复制全文）、[公共交互](../../../script/sky.js) |
| 依赖资源 | 内容直接写在 HTML 里，共用 images/sky/plane.svg 与 fonts/outfit.woff2 |
| 数据来源 | 静态 HTML；笔记正文无需接口 |
| 访问控制 | 无（公共导航「探索」可直接进入） |
| 相关资源 | `images/sky/AI.svg` |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

- **给谁看**：自己（工作中随时查）与同行（可复制提示词 / 规则）。
- **核心任务**：用搜索 + 主题筛选快速定位一条笔记，展开阅读，一键复制全文或复制全部代理规则。
- **内容结构**：6 个主题，共 35 条；其中代理规则 20 条是主体。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 跳转链接 | `.studio-skip` | 跳到知识内容 | main 前 |
| 2 | 站点头与搜索 | #siteNav、#siteSearch | bayson 首页、栏目、探索、搜索、主题和 GitHub | main 前 |
| 3 | 游客导航 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前后 |
| 4 | 首屏 | `.knowledge-hero` | 眉题、标题、说明、绿色手册插画、收藏筛选 | main 内 |
| 5 | 检索工具条 | `#knowledge` `.knowledge-toolbar` | 搜索框、复制全部代理规则、6 个主题筛选、状态行 | main 内 |
| 6 | 空态 | `#knowledgeEmpty` | 无匹配提示 + 查看全部 | main 内 |
| 7 | 提示词 | `#prompts` | 01 / 07 条 | main 内 |
| 8 | 代理规则 | `#rules` | 02 / 20 条，含「复制全部 20 条代理规则」 | main 内 |
| 9 | 软件设计 | `#design` | 03 / 02 条 | 后续 |
| 10 | 智能体开发 | `#agent` | 04 / 02 条 | 后续 |
| 11 | 自动化工作流 | `#automation` | 05 / 02 条 | 后续 |
| 12 | 产品分析 | `#product` | 06 / 02 条 | 后续 |
| 13 | 页尾 | `footer` | 标语 + 打开小工具入口 | 尾部 |
| 14 | 签名条 | .island-sign | 人物、手写签名、护照与终端 | script/island-ui.js |
| 15 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

- 旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。
- 游览模式在正文前后显示导览条，随页面滚动，弹窗宽度上限 630px。
- 桌面探索菜单双列，窄屏在折叠导航内显示。签名条人物打开橘猫面板。
- 页脚前的签名条采用可换行横排。探索菜单包含知识群岛和此刻，关于我菜单包含成长地图。
- `.shelf-copy` 与 `.shelf-art` 同处封面，右侧 SVG 为装饰。760px 以下正文限宽，标题与操作保留。

- **容器**：`.studio-wrap` `width: min(1160px, 88%)` 居中。
- **首屏**：`.knowledge-hero` 双栏 `1fr / 300px`，`gap: 72px`；封面卡右倾 3°、左侧 7px 浅蓝书脊、硬阴影 `9px 10px #eaf1ff`，模拟一本手册。
- **工具条**：整宽卡片，内部两行：第一行「搜索 + 复制全部」，第二行「6 个筛选按钮」，第三行状态。
- **笔记区**：每个主题一个 `section`；标题行左侧 `h2` + 说明，右侧 `01 / 07 NOTES` 计数；下方 `.knowledge-grid` 三列卡片。
- **卡片**：`<details>` 结构，`summary` 内是标题 + 摘要 + 「阅读原文 ＋」，展开后显示正文。

## 5. 视觉样式

### 5.1 颜色

明暗主题以 [全局色板](../README.md) 为准。下表列出浅色默认值。

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 旅行中心选中项 | --isle-sea | #195ac8 |
| 导览主按钮 | --tour-action | #245feb |
| 场景 | --apricot、--sky-deep | #ec9141、#102a56 |
| 终端与提示 | --bi-code、--bi-mint、--bi-blue | #0a1930、#72edca、#2966ed |
| 页面底色 | `--paper` | `#f7f9fd` |
| 卡片 | `--card` | `#ffffff` |
| 正文 | `--ink` | `#152340` |
| 次要文字 | `--muted` | `#53637f` |
| 主色（链接 / 筛选选中） | `--blue` | `#2864ee` |
| 辅色（书脊 / 标签） | `--teal` | `#147a76` |
| 描边 | `--line` | `#dfe7f3` |
| 封面卡 | `.shelf-art` | 绿色手册与铅笔插画 |
| 封面硬阴影 | `.shelf-art` | SVG 内置柔和投影 |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 首屏 `h1` | `clamp(34px,3.9vw,58px)` / 800 | 窄屏缩小到 27–36px |
| 收藏按钮 | 13px / 600 | 显示本地收藏数 |
| 主题 `h2` | 23px / 650 | 字距 -.04em，前置编号色块 |
| 卡片 `h3` | 17px / 600 | 笔记标题 |
| 正文 `.card-text` | 15px / 400，行高 1.95 | 保留 `<br>` 换行 |
| 计数 / 序号 | `--mono` 11px | 01 / 07 NOTES |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 卡片圆角 | 18px |
| 工具条圆角 | 20px |
| 封面卡圆角 | 26px，移动端 20px |
| 网格间距 | 16px |
| 主题间距 | 44px |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 页面转场 | 主站内跳转 | 镜头、翻页、开幕或工具旋转，尊重系统与本地偏好 |
| 签名和纸飞机 | 签名进入视口、站内跳转 | 描边后停留，减少动态效果时直接显示 |
| 卡片悬停 | 鼠标移入 | 描边变色、上浮 1–2px、阴影加深 |
| 展开 / 收起 | 点击 `summary` | 原生 `<details>`，`＋` 旋转为 `−` |
| 复制反馈 | 点击复制 | toast「已复制」 |
| 筛选 | 点击主题 / 输入搜索 | 卡片即时显隐，空态淡入 |
| 减弱动效 | `prefers-reduced-motion` | 关闭位移与过渡 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 旅行中心 | #islePanel、Isle.open() | 关联笔记增加手记反向链接，知识手册可离线阅读 |
| 游客导航 | #tourGuide、preview()、bookmark() | 技术探访第 4 站，从代理规则收藏前往工具箱 |
| 小岛偏好与橘猫 | #seasons、#catDialog、.pocket-cat | 调整季节与动效，记录上次访问、投喂、服饰和亲密度 |
| 签名条 | .island-sign、.island-pal | 读书人物与橘猫，点击可获得印章 |
| 旅行护照 | #journal、passport() | 收集九枚印章，提供手机操作入口 |
| 终端 | #baysonTerminal、#termCommand | 本地固定命令、历史和补全 |
| 个人收藏 | `.note-star、#savedToggle` | 绿色手册封面，35 条笔记支持本机收藏和组合筛选 |
| 站点头与搜索 | .site-nav、.nav-links、#siteSearch | 主题切换、导航、站内检索 |
| 手册封面 | `.shelf-art` | 笔记本与铅笔矢量图 |
| 工具条 | `.knowledge-toolbar` `.knowledge-toolbar-top` | 搜索 + 复制全部 |
| 搜索框 | `.studio-search` `#knowledgeSearch` | 匹配标题、摘要、正文 |
| 主题筛选 | `.knowledge-filters` `[data-category]` | 全部 / 提示词 / 代理规则 / 软件设计 / 智能体开发 / 自动化工作流 / 产品分析 |
| 状态行 | `#knowledgeCount` `.knowledge-status` | 「共 35 条笔记」 |
| 主题区块 | `.knowledge-section` `.knowledge-section-head` `.section-index` | 标题 + 说明 + 计数 |
| 笔记卡片 | `.knowledge-card` `details` `summary` | 标题、摘要、展开阅读 |
| 笔记正文 | `.knowledge-body` `.card-text` | 可含 `<strong>`、`<code>`、换行 |
| 复制全文 | `.knowledge-copy` | 复制单条笔记纯文本 |
| 复制全部规则 | `#copyAllRules` | 只复制 `data-rule="true"` 的 20 条，带序号 |
| 空态 | `#knowledgeEmpty` `#resetKnowledgeFilters` | 无匹配时提示 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 延伸 | 关联手记 | .garden-back | 阅读引用本条笔记的文章 | 独立文章页 |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 游客导航、当前站序号 | #tourOpen、.tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 封面 | 知识图谱 ↗ | .shelf-map | 浏览关联笔记 | journal.html#map |
| 导航 | 快速了解我、3D 工作室、项目模拟器、技术专栏、知识图谱 | .nav-group a | 公开页面跳转 | profile.html、room.html、cases.html、journal.html、journal.html#map |
| 偏好 | 小岛偏好 | #journal .journal-actions | 打开 | #seasons |
| 橘猫 | 喂小鱼、摸摸头、换装 | #catDialog | 更新本地状态 | 达到三次互动后可去小游戏 |
| 探索 | 知识群岛、此刻 · Now | .nav-group | 跳转 | islands.html、now.html |
| 人物 | 摸摸旁边的猫 | .island-pal | 互动 | 本页 |
| 签名操作 | 旅行护照、>_ 终端 | .island-sign button | 打开对话框 | #journal、#baysonTerminal |
| 护照 | 像素模式、开发者终端 | #journal button | 切换风格或打开终端 | 本页 |
| 个人收藏 | 我的收藏 | `.note-star、#savedToggle` | 添加、取消收藏或仅看收藏 | 本机 bayson.savedNotes |
| 返回首页 | bayson、首页 | .nav-logo、.nav-links | 跳转 | ../index.html#top |
| 公共操作 | 搜索本站、明暗模式、展开菜单 | .nav-actions | 打开检索、切换或展开 | 本页 |
| 探索 | 项目演示、小技能、小工具、内容小屋 | .nav-group | 跨页导航 | demo、AI、tool、semantic-space |
| 搜索 | 搜索标题或原文… | `#knowledgeSearch` | 实时过滤 | 本页 |
| 清除搜索 | 清除 | `#clearKnowledgeSearch` | 清空并重筛 | 本页 |
| 复制全部规则 | 复制全部 20 条代理规则 | `#copyAllRules` | 拼接 20 条规则并复制 | 剪贴板 |
| 主题筛选 | 全部 35 / 提示词 7 / 代理规则 20 / 软件设计 2 / 智能体开发 2 / 自动化工作流 2 / 产品分析 2 | `.knowledge-filters button` | 切换分类 | 本页 |
| 空态恢复 | 查看全部笔记 | `#resetKnowledgeFilters` | 重置搜索与分类 | 本页 |
| 阅读原文 | 阅读原文 ＋ | `summary` | 展开 / 收起正文 | 本页 |
| 复制全文 | 复制全文 | `.knowledge-copy` | 复制当前笔记 | 剪贴板 |
| 页尾 | 打开小工具 ↗ | 页尾链接 | 跳转 | `tool.html` |

## 8. 交互与状态

- 手记入口置于 details 内原文区之外，保留原文复制和笔记收藏。 旅行信息只保存在本机，可导出与恢复。
- 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。
- 站内搜索可按标题打开五篇手记。旅行护照内可调整季节、节日和转场偏好。
- 在非输入区域键入 bayson 打开终端。help 查看命令，Tab 补全，上下键回看历史，Esc 关闭。↑↑↓↓←→←→BA 切换像素模式。印章存入 bayson.awards。
- 收藏按卡片 ID 存储，筛选条件与搜索、分类取交集。打开其他笔记的深链接会清除挡住目标的筛选条件。

- 公共页头支持键盘菜单、Ctrl / Cmd + K 检索以及明暗切换。主题保存在 bayson.theme，跨页检索按需读取同源公开页面。

- **检索**：关键词按空格拆分，必须全部命中（标题 + 摘要 + 正文）；同时叠加主题筛选。
- **计数**：`#knowledgeCount` 实时更新；筛选按钮上的数字是静态总数，不随搜索变化。
- **复制全部**：只选 `data-rule="true"` 的卡片，按 `1. 2. 3.` 编号；没有规则时提示。
- **复制单条**：`plainText()` 去掉「复制全文」等按钮文字，保留正文。
- **空态**：无匹配时隐藏所有区块并显示空态卡。
- **无障碍**：`aria-pressed` 标选中分类、`aria-live` 播报数量、`summary` 原生可键盘展开。

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≥901px | 探索菜单分两列，限制高度 |
| ≤550px、520px、360px | 依次收紧签名、按钮、人物宽度 |
| 1060px / 900px / 760px / 355px | 主容器变为 94%、导航收为菜单、主容器变为 90%、压缩导航间距 |
| `max-width: 1000px` | 笔记网格三列变两列；封面随容器缩小 |
| `max-width: 760px` | 首屏单栏；工具条纵向；网格单列；筛选按钮换行 |

## 10. 内容维护

每张 .knowledge-card 有独立的 note-N 锚点，站内搜索与内容小屋通过该锚点自动展开笔记。新增卡片需分配未使用的标识并重建内容小屋索引。

| 想改什么 | 改哪里 |
| --- | --- |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 技术专栏标题 | script/sky.js 的 stories，和 script/journal.js 同步 |
| 季节与橘猫 | script/life.js 中的 season、draw、meet 与 care |
| 签名、角色、印章与命令 | script/island-ui.js 的 strip、mascot、awards 与 commands |
| 首屏标题 / 说明 | `.knowledge-hero` |
| 封面文字 / 主题数 / 笔记数 | `.shelf-art`（`06 个主题 / 35 条笔记`） |
| 新增一条笔记 | 对应 `#prompts` 等区块的 `.knowledge-grid` 里复制一张 `.knowledge-card`，改 `data-category`、序号、标题、摘要、正文 |
| 新增一个主题 | 新增 `section` + 工具条筛选按钮 + 计数 |
| 代理规则总数 | `#copyAllRules` 文案、`#rules` 的 `section-index`、筛选按钮数字 |
| 复制文案 | `script/AI.js` 的 `plainText()` / 拼接逻辑 |

## 11. 修改须知

- 与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。
- 修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。
- 偏好键沿用 bayson. 前缀，不写入远端。交互保留键盘操作及减少动态效果。
- 签名、终端和护照在九个主导航页与群岛共用。命令只允许静态白名单，保存内容只在本机读取。
- 公共样式和脚本见 css/sky.css、script/sky.js。修改页头时同步首页和其他两个公开内页。

- **关联文件**：`css/AI.css`、`script/AI.js`、`css/studio.css`。
- **数字必须一致**：首屏 35、筛选按钮 35 / 7 / 20 / 2 / 2 / 2、各区块 `01 / 07 NOTES`、复制按钮「20 条」——四处任一改动都要一起改。
- **代理规则**：只有 `data-rule="true"` 的卡片会被「复制全部」收录；新增规则卡记得加这个属性。
- **正文排版**：正文允许 `<br>`、`<strong>`、`<code>`；不要塞入脚本或外部资源。
- **必须同步**：本文件 + [`docs/change.md`](../../change.md) 的「小技能 · 知识手册」章节。
