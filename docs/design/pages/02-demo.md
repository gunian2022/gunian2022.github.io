# 项目演示 · pages/demo.html

> 作品展厅：用「浏览器窗口」式截图走廊 + 两段实战录像，证明项目真的能跑起来。

---

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 分享信息 | head 中的 canonical、Open Graph 和大图卡片，正式地址忽略导览参数 |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 场景交互 | css/life.css、script/life.js，本地保存偏好和橘猫状态 |
| 群岛交互 | css/island-ui.css、script/island-ui.js、images/sky/mark.svg |
| 页面文件 | [`pages/demo.html`](../../../pages/demo.html) |
| 线上路径 | `/pages/demo.html` |
| 页面类型 | 项目展示页（截图画廊 + 视频弹窗） |
| `<title>` | 项目演示 \| 陈柏贤 |
| 样式文件 | [`css/demo.css`](../../../css/demo.css)、[公共主题](../../../css/sky.css) |
| 脚本文件 | [`script/demo.js`](../../../script/demo.js)（`defer`）、[公共交互](../../../script/sky.js) |
| 依赖资源 | `images/projects/erp/*.png`（7 张）、`images/projects/auto-listing/*.png`（4 张）、`images/projects/demo/*.jpg`、`demo_video/customer-service-web.mp4`、`demo_video/ai-video-web.mp4`，共用 images/sky/plane.svg 与 fonts/outfit.woff2 |
| 数据来源 | 静态 HTML + 图片 / 视频文件，无接口 |
| 访问控制 | 无 |
| 相关资源 | `images/sky/demo.svg` |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

- **给谁看**：想快速判断项目真实度的招聘方、客户、合作方。
- **核心任务**：把 ERP 与自动化上架系统的真实界面一次性铺开，再用视频补上「流程在动」的证据。
- **与首页关系**：首页讲项目价值与结果，本页提供界面证据；页尾把人送回首页 `#projects`。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 跳转链接 | `.skip-link` | 键盘用户直达作品内容 | main 前 |
| 2 | 站点头与搜索 | #siteNav、#siteSearch | bayson 首页、栏目、探索、搜索、主题和 GitHub | main 前 |
| 3 | 游客导航 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前后 |
| 4 | 展厅首屏 | `#top` `.showcase-hero` | 放映室标题、说明、三个展区链接及播放器插画 | main 内 |
| 5 | 作品分类导航 | `.project-nav` | ERP 系统 07 / 自动化上架 04 / 视频演示 02 | main 内 |
| 6 | ERP 展区 | `#erp` | 项目介绍、3 步故事条、7 张截图画廊、标签 | main 内 |
| 7 | 自动上架展区 | `#listing` | 项目介绍、3 步故事条、4 张截图画廊 | main 内 |
| 8 | 视频展区 | `#videos` | 2 张视频卡（客服自动化、AI 视频生成） | main 内 |
| 9 | 页尾引导 | `.showcase-end` | 「界面背后，还有实现的细节」+ 回首页按钮 | main 内 |
| 10 | 签名条 | .island-sign | 人物、手写签名、护照与终端 | script/island-ui.js |
| 11 | 页脚 | `.showcase-footer` | 版权、标语、回到顶部 | main 后 |
| 12 | 截图大图弹窗 | `#screenDialog` | 单图放大、原图链接、上一张 / 下一张 | main 后 |
| 13 | 视频弹窗 | `#videoDialog` | `<video>` 播放器、直接打开链接 | main 后 |
| 14 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

- 旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。
- 游览模式在正文前后显示导览条，随页面滚动，弹窗宽度上限 630px。
- 桌面探索菜单双列，窄屏在折叠导航内显示。签名条人物打开橘猫面板。
- 页脚前的签名条采用可换行横排。探索菜单包含知识群岛和此刻，关于我菜单包含成长地图。
- `.shelf-copy` 与 `.shelf-art` 同处封面，右侧 SVG 为装饰。760px 以下正文限宽，标题与操作保留。

- **容器**：`.wrap` `width: min(1160px, 88%)` 居中；窄屏左右间距收紧。
- **首屏**：`.showcase-hero` 双栏 `1.3fr / 1fr`，`gap: 60px`；索引卡为竖排 3 行链接，每行「编号 / 名称 / 数量」三段式。
- **分类导航**：横向胶囊条，滚动时吸附在视口顶部（`position` 由脚本切换）。
- **展区**：单列纵向；展区标题与「查看项目案例」链接左右对齐。
- **故事条**：`.story-strip` 三列等宽，编号 + 标题 + 一句说明。
- **画廊**：`.screen-gallery` 模拟浏览器窗口（顶栏 + 舞台 + 控制条 + 缩略图条），舞台内截图横向滑动；一次显示一张主图。
- **视频**：`.video-grid` 两列，卡片 = 海报 + 播放标记 + 时长 + 文案区。
- **层级**：`<dialog>` 使用原生顶层层（top layer），无需额外 `z-index`。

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
| 卡片 / 画廊表面 | `--card` | `#ffffff` |
| 正文 | `--ink` | `#152340` |
| 次要文字 | `--muted` | `#53637f` |
| 主色（链接、编号） | `--blue` | `#2864ee` |
| 辅色（标签、数据） | `--teal` | `#147a76` |
| 描边 | `--line` | `#dfe7f3` |
| 阴影 | `--shadow` | `0 10px 32px rgb(38 78 145 / 8%)` |
| 海报遮罩 | `.video-poster::after` | 深墨色渐变 |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 首屏 `h1` | `clamp(34px,3.9vw,58px)` / 800 | 窄屏缩小到 27–36px |
| 展区 `h2` | `clamp(1.5rem, 2.5vw, 2rem)`（约 24–32px）/ 650 | 前缀编号与英文眉题 |
| 眉题 `.eyebrow` | 11px / 600，字距 .18em | 大写英文 |
| 正文 | 15px / 400，行高 1.8 | 系统无衬线 |
| 编号 / 时长 | `--mono` | 等宽数字 |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 画廊圆角 | 18–22px；外框带窗口顶栏 |
| 卡片圆角 | 18px |
| 胶囊 | 999px（分类导航、标签、按钮） |
| 展区间距 | `.exhibit` / `.video-section` 顶部 `padding-top: 76px` |
| 截图舞台高度 | 随图片比例，桌面约 520–640px |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 页面转场 | 主站内跳转 | 镜头、翻页、开幕或工具旋转，尊重系统与本地偏好 |
| 签名和纸飞机 | 签名进入视口、站内跳转 | 描边后停留，减少动态效果时直接显示 |
| 展区入场 | 滚动进入视口 | `.reveal` 上移 + 淡入 |
| 画廊切换 | 缩略图 / 前后按钮 / 键盘 / 左右滑动 | 截图切换带淡入与位移 |
| 视频卡悬停 | 鼠标移入 | 海报轻微放大、播放标记放大 |
| 弹窗 | 打开 / 关闭 | 原生 `dialog` 淡入，点遮罩关闭 |
| 减弱动效 | `prefers-reduced-motion` | 关闭入场与位移 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 旅行中心 | #islePanel、Isle.open() | 放映剧院接入地图、路线返回、手记全文检索和旅行记录 |
| 游客导航 | #tourGuide、preview()、bookmark() | 初次来访第 2 站，提示查看跨境 ERP 的第 4 张截图 |
| 小岛偏好与橘猫 | #seasons、#catDialog、.pocket-cat | 调整季节与动效，记录上次访问、投喂、服饰和亲密度 |
| 签名条 | .island-sign、.island-pal | 休息人物与橘猫，点击可获得印章 |
| 旅行护照 | #journal、passport() | 收集九枚印章，提供手机操作入口 |
| 终端 | #baysonTerminal、#termCommand | 本地固定命令、历史和补全 |
| 展区直达 | `.show-links a` | 蓝色放映室封面，直达 ERP、上架和实战录像三个展区 |
| 站点头与搜索 | .site-nav、.nav-links、#siteSearch | 主题切换、导航、站内检索 |
| 站点导航条 | `.project-nav` `.nav-label` | 三个锚点，滚动时当前展区高亮 |
| 展区标题 | `.exhibit-heading` `.exhibit-title` `.text-link` | 标题 + 右上角「查看项目案例 / 技术细节」 |
| 故事条 | `.story-strip` `.story-no` | 业务起点 / 实现路径 / 交付结果 |
| 截图画廊 | `.screen-gallery` `.screen-browser-bar` `.screen-stage` `.screen-slide` | 浏览器窗口式截图走廊 |
| 画廊控制 | `.screen-toolbar` `.screen-pagination` `.screen-counter` `.icon-button` | 上一张 / 下一张 / 计数 |
| 缩略图条 | `.screen-filmstrip` `.film-thumb` | 底部缩略图选择（脚本生成） |
| 放大按钮 | `.screen-open` `.screen-zoom` | 打开大图弹窗 |
| 图注 | `.screen-caption-index` | 01 / 02 编号 + 标题 + 说明 |
| 视频卡 | `.video-card` `.video-poster` `.play-mark` `.video-duration` `.video-copy` | 海报、播放标记、时长、标签 |
| 图片弹窗 | `#screenDialog` `.dialog-shell` `.dialog-header` `.dialog-footer` | 大图、原图链接、翻页 |
| 视频弹窗 | `#videoDialog` `#videoPlayer` `#videoStatus` | 原生播放器 + 状态提示 |
| 页尾引导 | `.showcase-end` `.pill-link` | 回首页看架构 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 游客导航、当前站序号 | #tourOpen、.tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 放映室 | 交互模拟 ↗ | .show-links a | 跳转 | cases.html |
| 导航 | 快速了解我、3D 工作室、项目模拟器、技术专栏、知识图谱 | .nav-group a | 公开页面跳转 | profile.html、room.html、cases.html、journal.html、journal.html#map |
| 偏好 | 小岛偏好 | #journal .journal-actions | 打开 | #seasons |
| 橘猫 | 喂小鱼、摸摸头、换装 | #catDialog | 更新本地状态 | 达到三次互动后可去小游戏 |
| 探索 | 知识群岛、此刻 · Now | .nav-group | 跳转 | islands.html、now.html |
| 人物 | 摸摸旁边的猫 | .island-pal | 互动 | 本页 |
| 签名操作 | 旅行护照、>_ 终端 | .island-sign button | 打开对话框 | #journal、#baysonTerminal |
| 护照 | 像素模式、开发者终端 | #journal button | 切换风格或打开终端 | 本页 |
| 展区直达 | 三个项目分区 | `.show-links a` | 前往对应展区 | #erp、#listing、#videos |
| 返回首页 | bayson、首页 | .nav-logo、.nav-links | 跳转 | ../index.html#top |
| 公共操作 | 搜索本站、明暗模式、展开菜单 | .nav-actions | 打开检索、切换或展开 | 本页 |
| 探索 | 项目演示、小技能、小工具、内容小屋 | .nav-group | 跨页导航 | demo、AI、tool、semantic-space |
| 展区外链 | 查看项目案例 ↗ / 查看技术细节 ↗ | `.text-link` | 回首页对应项目卡 | `../index.html#projErp` 等 |
| 截图 | 点击截图 / ↗ 放大查看 | `.screen-open` | 打开大图弹窗 | `#screenDialog` |
| 画廊翻页 | ← / → | `[data-prev]` / `[data-next]` | 上一张 / 下一张 | 本页 |
| 视频卡 | 播放实战录像 ↗ | `.video-card[data-video]` | 打开视频弹窗并加载 | `#videoDialog` |
| 弹窗关闭 | 关闭 × | `[data-close]` | 关闭弹窗 | 本页 |
| 原图 / 原视频 | 打开原图 ↗ / 直接打开视频 ↗ | `#originalImage` / `#directVideo` | 新窗口打开资源 | 原始文件 |
| 页尾 | 查看项目笔记 ↗ | `.pill-link` | 回首页项目区 | `../index.html#projects` |
| 回到顶部 | 回到顶部 ↑ | `footer a` | 滚动 | `#top` |

## 8. 交互与状态

- 放映剧院接入地图、路线返回、手记全文检索和旅行记录。 旅行信息只保存在本机，可导出与恢复。
- 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。
- 站内搜索可按标题打开五篇手记。旅行护照内可调整季节、节日和转场偏好。
- 在非输入区域键入 bayson 打开终端。help 查看命令，Tab 补全，上下键回看历史，Esc 关闭。↑↑↓↓←→←→BA 切换像素模式。印章存入 bayson.awards。
- 公共页头支持键盘菜单、Ctrl / Cmd + K 检索以及明暗切换。主题保存在 bayson.theme，跨页检索按需读取同源公开页面。

- **画廊**：脚本接管点击、键盘（←/→/Home/End）与指针滑动；`data-gallery` 标记的区块独立工作；`hidden` 的控制条与缩略图由脚本显隐。
- **图片弹窗**：打开时写入大图 `src`、图注、计数与原图链接；支持 Esc、点遮罩、关闭按钮；关闭后焦点回到触发元素。
- **视频弹窗**：点击视频卡后设置播放源并播放；出错时 `#videoStatus` 显示失败提示，可用「直接打开视频」兜底。
- **空态 / 错误态**：图片加载失败显示 `alt`；视频不支持时显示降级文案。
- **无障碍**：跳转链接、`aria-label`、`aria-live` 状态、`aria-current="location"` 标当前分类；弹窗使用原生 `dialog` 语义。

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≥901px | 探索菜单分两列，限制高度 |
| ≤550px、520px、360px | 依次收紧签名、按钮、人物宽度 |
| 1060px / 900px / 760px / 355px | 主容器变为 94%、导航收为菜单、主容器变为 90%、压缩导航间距 |
| `max-width: 980px` | 首屏改为 1.15fr / 1fr，索引间距收紧 |
| `max-width: 700px` | 首屏和视频转单列，故事条纵向排列；画廊高度降低，图注字号下调 |
| `max-width: 360px` | 按钮与标签缩小，隐藏次要说明 |
| `hover: none` | 关闭依赖悬停的效果 |
| `prefers-reduced-motion` | 关闭揭示动画与平滑滚动 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 技术专栏标题 | script/sky.js 的 stories，和 script/journal.js 同步 |
| 季节与橘猫 | script/life.js 中的 season、draw、meet 与 care |
| 签名、角色、印章与命令 | script/island-ui.js 的 strip、mascot、awards 与 commands |
| 首屏标题 / 说明 | `.showcase-hero .hero-copy` |
| 分类导航数量 | `.project-nav a` 内的数字 |
| ERP / 上架项目介绍 | `#erp` / `#listing` 的 `.exhibit-intro`、`.project-tags`、`.story-strip` |
| 截图与图注 | 对应 `.screen-slide`：`img src`、`alt`、`figcaption` |
| 视频与海报 | `.video-card` 的 `href`、`data-poster`、`img src`、时长、文案 |
| 页尾引导 | `.showcase-end` |
| 弹窗文案 | `#screenDialog` / `#videoDialog` 的标题与说明 |

## 11. 修改须知

- 与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。
- 修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。
- 偏好键沿用 bayson. 前缀，不写入远端。交互保留键盘操作及减少动态效果。
- 签名、终端和护照在九个主导航页与群岛共用。命令只允许静态白名单，保存内容只在本机读取。
- 公共样式和脚本见 css/sky.css、script/sky.js。修改页头时同步首页和其他两个公开内页。

- **关联文件**：`css/demo.css`、`script/demo.js`。
- **画廊结构**：新增截图必须同时补 `img`、`figcaption`，并保持 `.screen-slide` 顺序；数量文案（如 `07 SCREENS`）要同步。
- **视频**：保证 `demo_video/*.mp4` 与 `images/projects/demo/*-poster.jpg` 存在，否则卡片空白。
- **不要**把大图直接内联为 base64；画廊依赖真实文件与原图链接。
- **必须同步**：本文件 + [`docs/change.md`](../../change.md) 的「项目演示」章节；如首页项目卡文案变化，同步 `01-home.md`。
