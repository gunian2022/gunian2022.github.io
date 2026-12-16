# 首页 · index.html

> 陈柏贤的个人博客与作品集。深圳湾插画引出个人介绍，项目、笔记、经历及联系方式均可直接定位。

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 成长索引 | script/timeline.js，项目锚点与 script/cases.js 一致 |
| 分享信息 | head 中的 canonical、Open Graph 和大图卡片，正式地址忽略导览参数 |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 场景交互 | css/life.css、script/life.js，本地保存偏好和橘猫状态 |
| 群岛交互 | css/island-ui.css、script/island-ui.js、images/sky/mark.svg、css/shore.css、script/shore.js、script/stories.js、images/sky/pixel.svg |
| 页面文件 | [index.html](../../../index.html) |
| 线上路径 | GitHub Pages 根路径 `/` |
| 页面类型 | 纯静态中文长页面，项目详情使用原生 dialog |
| 标题 | Bayson Island · 作者名及全栈开发与 AI 应用方向 |
| 样式文件 | [sky.css](../../../css/sky.css) 公共主题、导航、搜索，[blog.css](../../../css/blog.css) 首页 |
| 脚本文件 | [sky.js](../../../script/sky.js) 导航与检索，[main.js](../../../script/main.js) 案例、经历、流程、复制与隐藏入口 |
| 依赖资源 | `images/sky/` 下的 WebP 风景、纸飞机与七幅 SVG 封面，`images/projects/` 真实截图，`fonts/` 本地字体及许可 |
| 数据来源 | 项目与经历在 HTML 内，首次打开搜索时按需读取知识手册和工具页 |
| 访问控制 | 首页公开，人物头像连续点击三次可选择带密码门的页面 |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

- 首屏介绍个人方向与所在地，访客可以直接看作品或联系作者。
- 先看三个精选案例，再按方向查找全部七个项目。个人参与和平台已有能力分别说明。
- 保留实践笔记、工具与知识手册入口，以及完整的职业和校园经历。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 快捷跳转、进度 | .sky-skip、#scrollProgress | 键盘直达作品、滚动进度 | body 起始 |
| 2 | 页头与搜索 | #siteNav、#siteSearch | 纸飞机、导航、下拉、主题、搜索、GitHub | main 之前 |
| 3 | 首屏 | #top | 四季、节日、时段、职业、快速了解我、橘猫、流星与群岛入口 | main 起始 |
| 4 | 游客导航 | #tourInvite、#tourGuide | 四条路线、站点直达与上次进度 | 海湾首屏与项目之间 |
| 5 | 项目作品 | #projects | 筛选、7 个案例与流程、演示入口 | .projects-grid |
| 6 | 实践笔记 | #practice | 三篇实践笔记与五篇手记入口 | .practice-grid |
| 7 | 交互实验 | #lab | 知识手册、开发工具箱、内容小屋 | .resources、.lab-entry |
| 8 | 工作经历 | #experience | 3 段工作、4 段实习 | .career-timeline、.career-early-list |
| 9 | 全屏阅读 | #expFullscreenModal | 工作详情 | 经历之后 |
| 10 | 成长地图 | #journey | 六站经历、详情和对应链接 | script/stories.js |
| 11 | 成长时间轴 | .journey-index | 按年份、主题、项目筛选 | #journey 内 |
| 12 | 关于我 | #about | 自我介绍、三个方向和交付流程页签 | .about-layout、.method |
| 13 | 技术栈 | #skills | 四组技能 | .skill-workbench |
| 14 | 教育背景 | #education | 学校、课程、学位章 | .education-pass |
| 15 | 奖项荣誉 | #awards | 竞赛、写作、认证等 7 项 | .honor-gallery、.honor-secondary |
| 16 | 校园经历 | #school | 两段组织经历 | .campus-roles |
| 17 | 联系我 | #contact | GitHub 与复制地址 | .contact-invitation |
| 18 | 签名条 | .island-sign | 人物、手写签名、护照与终端 | script/island-ui.js |
| 19 | 页脚 | footer | 版权、迷路小岛和返回顶部 | main 尾部 |
| 20 | 图片与彩蛋 | #erpImageDialog、#eggModal | 放大截图、六个隐藏入口 | main 之后 |
| 21 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

- 旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。
- 首页灯塔卡展示站点顺序，弹窗宽度上限 630px。
- 桌面探索菜单双列，窄屏在折叠导航内显示。签名条人物打开橘猫面板。
- 海湾层按首屏宽高重算坐标，保持人物、头像热区与猫对齐。成长地图桌面横排，窄屏左侧为站点，右侧为说明。
- 页脚前的签名条采用可换行横排。探索菜单包含知识群岛和此刻，关于我菜单包含成长地图。
- 桌面容器宽度 min(1160px, 88%)，全幅首屏最小高度 clamp(570px, 42vw, 710px)。文案靠左，插画人物位于右侧。
- 导航固定在视口顶部，内容滚动时浮现半透明底。导航层级 80，进度条 90，原生弹窗进入浏览器顶层。
- 项目、笔记、主要奖项各三列，资源、技能、关于与校园经历两列。工作经历纵排。
- 案例弹窗宽度 min(800px, 92vw)，上限 88dvh，标题栏吸顶。全屏经历的正文最大阅读宽度约 850px。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 旅行中心选中项 | --isle-sea | #195ac8 |
| 导览主按钮 | --tour-action | #245feb |
| 场景 | --apricot、--sky-deep | #ec9141、#102a56 |
| 海湾 | --sunset、--bay-night、--bay-glow | #ffb789、#121e4b、#ffd675 |
| 终端与提示 | --bi-code、--bi-mint、--bi-blue | #0a1930、#72edca、#2966ed |
| 底色、卡片 | --paper、--card | #f7f9fd、#fff |
| 正文、辅助 | --ink、--muted | #152340、#53637f |
| 强调、辅助 | --blue、--teal | #2864ee、#147a76 |
| 描边、浅底 | --line、--tint | #dfe7f3、#eaf1ff |
| 首屏与状态 | --hero、--green | #f1faff、#18b884 |
| 夜间底色、卡片、正文、强调 | html.night | #0c1528、#152239、#eef5ff、#8ebaff |
| 联系与实验入口 | .contact-invitation、.lab-entry | #112144 → #204583 → #3067b1 |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 标题 | clamp(48px,4.42vw,72px) / 800 | Headline 与主站字体 |
| 章节 | 28px / 800 | 中文标题、线性图标、Caveat 英文小标题 |
| 品牌与数字 | 29px / 700 等 | Outfit |
| 正文 | 15px / 400 | 系统中文无衬线，1.8 倍行高 |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 页面间距 | 章节 80px，栅格 24px |
| 圆角 | 卡片 20px，按钮 14px，弹窗 22px |
| 导航 | 高 78px，窄屏 68px |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 页面转场 | 主站内跳转 | 镜头、翻页、开幕或工具旋转，尊重系统与本地偏好 |
| 海湾 | 时段及用户点击 | 云、草、尾巴、流星与飞机，降低动效时关闭 |
| 案例 | 打开 ERP 或播放流程 | 核算时长柱图、三节点轮播 |
| 签名和纸飞机 | 签名进入视口、站内跳转 | 描边后停留，减少动态效果时直接显示 |
| 图片缩放与卡片上浮 | 悬停 | 图片比例 1.045，卡片上移 5px |
| 进度与高亮 | 滚动 | 顶部进度条缩放，当前链接 aria-current |
| 页面定位 | 锚点 | 平滑滚动，尊重减少动态效果设置 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 时间轴与手记 | script/timeline.js、.isle-essays | 游客导航 2.0、登岛票、十处地标、纪念册、时间轴与本机数据管理 |
| 旅行中心 | #islePanel、Isle.open() | 游客导航 2.0、登岛票、十处地标、纪念册、时间轴与本机数据管理 |
| 游客导航 | #tourGuide、preview()、bookmark() | 首页新增灯塔导览卡和四条推荐路线，支持直达站点与继续游览 |
| 小岛偏好与橘猫 | #seasons、#catDialog、.pocket-cat | 调整季节与动效，记录上次访问、投喂、服饰和亲密度 |
| 时段插画 | .weather-box、#weatherFX | 五种场景与像素海湾 |
| 工程案例 | .study、.time-chart、.flow-nodes | 难点、技术、三节点流程与复盘 |
| 成长地图 | .metro-track、.metro-story | 站点与对应链接 |
| 签名条 | .island-sign、.island-pal | 编程人物与橘猫，点击可获得印章 |
| 旅行护照 | #journal、passport() | 收集九枚印章，提供手机操作入口 |
| 终端 | #baysonTerminal、#termCommand | 本地固定命令、历史和补全 |
| 隐藏选择面板 | `.egg-places` | bayson 品牌和深圳湾首屏，三连击头像后可通过图标或下拉框选择六个隐藏入口 |
| 顶栏 | .site-nav、.nav-group、#navToggle | 下拉使用 details |
| 搜索 | #siteSearch、loadIndex() | 按需建立内存索引 |
| 个人名片 | .hero、.hero-copy、.avatar | 主视觉和人物头像点击区 |
| 项目网格 | .project-card、.project-cover、.project-summary | 展示方向、名称与介绍 |
| 详情 | .case-dialog、openProject() | 成果、要点、案例、技术与截图 |
| 笔记和资源 | .practice-card、.resources、.lab-entry | 链接案例、工具和知识空间 |
| 工作经历 | .career-card、.exp-box、.career-early | 展开、阅读、实习折叠 |
| 自我介绍 | .about-intro、.about-capability、.lab-flow | 三个领域和三步流程 |
| 技术和学校 | .skill-workbench-card、.education-pass、.honor-card、.campus-card | 技能、教育与荣誉 |
| 联系和隐藏入口 | .contact-invitation、#eggModal | 复制、选择与进入 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 首访 | 收起邀请、选择路线 | #firstTicket、#tourInvite | 收起提示或挑选兴趣路线 | 首页、#tourGuide |
| 成长 | 年份、主题、项目、重置 | .journey-index | 组合筛选与跳转 | 个人经历、项目模拟器 |
| 手记 | 五篇复盘、迷路小岛 | .isle-essays、footer a | 阅读或查看返回路线 | 独立文章、404.html |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 游客导航、选择路线、继续游览 | #tourOpen、#tourInvite | 切换路线、查看站点与预计时间 | #tourGuide |
| 站点 | 认识我、看作品、试运行、读复盘、看近况 | #tourInvite li a | 直达选中站，续游时随路线变化 | 当前路线页面 |
| 季节 | 春日、夏日、秋日、冬日 | #season | 季节与节日预览 | #seasons |
| 首屏 | 快速了解我 | .quick-intro | 打开简历 | pages/profile.html |
| 互动 | 交互模拟、复制案例链接 | .flow-actions | 打开模拟器或复制链接 | pages/cases.html 和项目地址 |
| 直达 | 技术专栏、工作室、技能树 | .bay-jump | 跳转 | 对应页面 |
| 橘猫 | 陪橘子玩 | .pet-hello | 打开宠物互动 | #catDialog |
| 导航 | 快速了解我、3D 工作室、项目模拟器、技术专栏、知识图谱 | .nav-group a | 公开页面跳转 | profile.html、room.html、cases.html、journal.html、journal.html#map |
| 偏好 | 小岛偏好 | #journal .journal-actions | 打开 | #seasons |
| 橘猫 | 喂小鱼、摸摸头、换装 | #catDialog | 更新本地状态 | 达到三次互动后可去小游戏 |
| 海湾 | 知识群岛 | .sky-control a | 进入 | pages/islands.html |
| 时段 | 自动、清晨、白昼、晚霞、星夜、深夜 | #period | 切换五种场景 | 本页 |
| 彩蛋 | 橘猫、纸飞机、流星 | #shoreCat、.nav-logo、#meteor | 三连击猫或标志，夜间点星 | #starWish 或印章 |
| 星愿 | 收好愿望、清除 | #starWish form | 更新本地愿望 | 本页 |
| 案例 | 播放流程示意、暂停演示 | .flow-actions | 逐步演示，可点节点切换 | 本弹窗 |
| 成长地图 | 六站与详情链接 | .metro-track button、.metro-story a | 选择后跳转 | 教育、奖项、项目、经历或此刻 |
| 探索 | 知识群岛、此刻 · Now | .nav-group | 跳转 | islands.html、now.html |
| 人物 | 摸摸旁边的猫 | .island-pal | 互动 | 本页 |
| 签名操作 | 旅行护照、>_ 终端 | .island-sign button | 打开对话框 | #journal、#baysonTerminal |
| 护照 | 像素模式、开发者终端 | #journal button | 切换风格或打开终端 | 本页 |
| 隐藏选择面板 | 六个图标 | `.egg-places` | 沿用原密码提示，支持键盘访问 | 六个隐藏页面 |
| 主导航 | 首页、项目作品、实践笔记、工作经历 | .nav-links | 定位 | 本页原锚点 |
| 关于我 | 个人简介、技术栈、教育背景、奖项荣誉、校园经历、联系我 | .nav-group | 下拉 | 本页 |
| 探索 | 项目演示、小技能 · 知识手册、小工具 · 工具箱、内容小屋 | .nav-group | 跳转 | pages/ 下的 demo、AI、tool、semantic-space |
| 工具 | 搜索本站、主题、GitHub、展开菜单 | .nav-actions | 弹窗、切换、外链或展开 | 当前页或 GitHub |
| 首屏 | 探索项目、联系我 | .hero-cta | 滚动 | #projects、#contact |
| 项目 | 精选、全部、AI 应用、业务系统、自动化 | .project-filter | 切换范围 | 本页 |
| 全部项目 | 查看全部 7 个项目、收起项目 | .more-projects | 精选与全部互切 | 本页 |
| 演示 | 项目演示 | .demo-link | 跳转 | pages/demo.html |
| 案例 | 项目名、实践卡片、相关案例 | .project-title 等 | 打开详情 | #proj… |
| 截图 | 放大截图 | .project-image-trigger | 打开大图 | #erpImageDialog |
| 资源 | 知识手册、开发工具箱、走进去 | .resources、.lab-entry | 跳转 | AI、tool、semantic-space |
| 经历 | 展开详情、收起详情、全屏查看 | .exp-box-actions | 阅读详情 | 本页 |
| 关于 | 问题、智能体、交付 | .lab-flow-node | 切换对应说明 | 本页 |
| 联系 | 在 GitHub 找到我、复制 GitHub 地址 | .contact-github、#copyGithub | 外链、复制 | GitHub 或剪贴板 |
| 隐藏入口 | 进入、取消 | #eggConfirm、#eggCancel | 选择并跳转 | 原有六个受保护页面 |

## 8. 交互与状态

- 点击首访邀请右侧 × 收起橘子的提示，灯塔路线保留。年份、主题、项目可组合筛选，跨年份的工作交付在两个年份都可找到。时间轴仅索引经历，原文单独保留。 旅行信息只保存在本机，可导出与恢复。
- 首页 #tour 直达面板，选择路线后可点任意站。bayson.tour.v1 在本机记住上次停留的路线和站序，存储不可用时仍可按链接游览。
- 四季按月份切换，春节按农历判断，圣诞与跨年按本地日期显示，均可手动预览。信件到期时在首屏出现提醒。
- 站内搜索可按标题打开五篇手记。旅行护照内可调整季节、节日和转场偏好。
- 本地时间以 05、08、17、19、23 点为界。bayson.period 保存手动模式，bayson.wish 保存愿望。深夜来客按真实时钟授予。三连击橘猫或标志触发动作，人物三连击仍由 main.js 处理。成长地图支持左右键。?collection=ai#projects 预选 AI，#wish 打开夜空许愿。
- 在非输入区域键入 bayson 打开终端。help 查看命令，Tab 补全，上下键回看历史，Esc 关闭。↑↑↓↓←→←→BA 切换像素模式。印章存入 bayson.awards。
- 头像连续点击三次打开 `#eggModal`，相邻两次间隔上限为 800ms。图标与原有选择框共用 `routes` 和 `requirePassword=1`。

- 初始为前三项精选，项目可属于多个分类。打开隐藏项目链接时切到全部。项目链接可分享，弹窗可按 Esc 或点遮罩关闭。
- 搜索支持 Ctrl / Cmd + K、方向键、Enter。跨页索引依赖同源 HTTP，直接打开本地文件时提供当前页和快捷入口。
- 主题存在 localStorage 的 bayson.theme 中，存储被禁时仍可临时切换。
- 复制失败时显示可选中的地址。连续三次点击人物头像打开原选择框，相邻点击间隔不超过 800ms。

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤960px、≤640px | 导览站点移到第二行，手机收紧插画与按钮 |
| ≤700px | 移动橘猫提示，收紧季节按钮 |
| ≤370px | 快速入口换行 |
| ≥901px | 探索菜单分两列，限制高度 |
| ≤700px | 海湾移至文案下方，成长路线纵排，流程图收紧 |
| ≤550px、520px、360px | 依次收紧签名、按钮、人物宽度 |
| ≥1750px | 风景按舞台尺寸定位 |
| ≤1160px | 主容器 90%，缩减间距 |
| ≤1060px | 顶栏宽 94% |
| ≤960px | 笔记、关于、主要奖项单列 |
| ≤900px | 导航改为菜单按钮 |
| ≤790px | 筛选换行、作品两列、资源和校园经历单列 |
| ≤700px | 首屏文案居中，插画移到下方，技能单列 |
| ≤560px | 作品单列 |
| ≤380px、≤355px | 收紧筛选、首屏按钮及导航 |
| prefers-reduced-motion | 关闭过渡、动画和平滑滚动 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 时间轴与手记 | script/timeline.js、.isle-essays |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes，默认路线需同步 index.html 的 #tourInvite 静态链接，首站和时间同步仓库 README.md |
| 技术专栏标题 | script/sky.js 的 stories，和 script/journal.js 同步 |
| 季节与橘猫 | script/life.js 中的 season、draw、meet 与 care |
| 场景与问候 | script/shore.js、css/shore.css、images/sky/pixel.svg |
| 项目说明、成长节点 | script/stories.js 中的 projects 与 stops，经历正文独立保留 |
| 签名、角色、印章与命令 | script/island-ui.js 的 strip、mascot、awards 与 commands |
| 姓名、地点、标语与插画 | .hero-copy、images/sky/bay.webp、head 中的分享信息 |
| 案例 | 对应 article.project-card 的 id、data-categories、摘要与 dialog 正文 |
| 成果数字 | ERP 详情 .project-impact、对应 .career-metrics、.practice-card |
| 内容小屋 | .lab-entry 与内容小屋统计同步 |
| 工作经历 | .career-card、.exp-box-detail-inner、.career-early |
| 隐藏入口 | #eggSelect 与 script/main.js 的 routes |

## 11. 修改须知

- 与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。
- 修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。
- 偏好键沿用 bayson. 前缀，不写入远端。交互保留键盘操作及减少动态效果。
- 签名、终端和护照在九个主导航页与群岛共用。命令只允许静态白名单，保存内容只在本机读取。
- 九个主导航页面头部结构一致，主题与交互共用 sky.css、sky.js。不要将公开搜索扩展到受保护页面。
- 保留项目卡 class、id、首个 h3 和 project-desc。改语料后运行 `python script/build-semantic-space.py` 并同步静态统计。日常网站部署无需构建。
- 密码门仅作前端弱隔离。变更同步 [记录](../../change.md) 与 [设计索引](../README.md)。
