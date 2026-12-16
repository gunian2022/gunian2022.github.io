# 快速了解我 · pages/profile.html

> 简历速览、工程技能树、七个案例和打印版。

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 分享信息 | head 中的 canonical、Open Graph 和大图卡片，正式地址忽略导览参数 |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 页面文件 | [pages/profile.html](../../../pages/profile.html) |
| 线上路径 | /pages/profile.html |
| 标题 | 快速了解我 · Bayson Island |
| 公共资源 | css/sky.css、css/life.css、script/life.js、script/island-ui.js、css/island-ui.css、script/sky.js、images/sky/mark.svg、images/sky/plane.svg |
| 独立资源 | css/profile.css、script/profile.js |
| 数据 | 首页项目、个人简介和工作摘要的静态摘录 |
| 访问控制 | 公开静态页面 |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

简历速览、工程技能树、七个案例和打印版。可从主导航和首页对应区块进入。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 主导航与搜索 | #siteNav、#siteSearch | 站内搜索及公共导航 | main 前 |
| 2 | 游客导航 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前后 |
| 3 | 简历封面 | #intro | 背景、打印与联系 | main |
| 4 | 快速路线 | .bio-steps | 四个锚点 | #intro 后 |
| 5 | 项目速览 | #workSamples | 七张原文与演示卡 | .bio-grid |
| 6 | 技能树 | #tree | 技术、证据与关联阅读 | .skill-tree |
| 7 | 近期经历 | #roles | 三段原文摘要与完整经历链接 | main 尾部 |
| 8 | 签名和页脚 | .island-sign、footer | 护照和返回首页 | main 后 |
| 9 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。

游览模式在正文前后显示导览条，随页面滚动，弹窗宽度上限 630px。

封面使用海湾插画。项目三列，技能分支与说明为 1.6 比 1 的双栏。打印采用 A4 纵向与 14mm 页边距。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 旅行中心选中项 | --isle-sea | #195ac8 |
| 导览主按钮 | --tour-action | #245feb |
| 线条节点 | --bio-leaf | #278473 |
| 封面文字 | .bio-head | #142444 |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 技能标签 | 13px | 主站字体 |
| 打印 | 10pt | 正文单独设定 |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 封面 | 26px 圆角 |
| 项目 | 19px 圆角、24px 内边距 |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 路线 | 点击导航 | 定位锚点 |
| 技能 | 点击按钮 | 替换案例与阅读链接 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 招聘路线 | script/guide.js、#connect | 三分钟招聘官专线分为五站，代表项目可展开，保留完整打印简历 |
| 旅行中心 | #islePanel、Isle.open() | 三分钟招聘官专线分为五站，代表项目可展开，保留完整打印简历 |
| 游客导航 | #tourGuide、preview()、bookmark() | 初次来访第 1 站，读完个人与项目速览可前往项目演示 |
| 简历 | .bio-head、.bio-grid、.bio-work | 可直接打印 |
| 技能树 | #branches、#evidence | 三类技术与对应链接 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 招聘官专线 | 再看另外 4 个项目、仅看代表项目 | #moreHire | 切换项目范围 | #workSamples |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 游客导航、当前站序号 | #tourOpen、.tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 打印 | 打印 / 保存简历 | #resume | 调用浏览器打印 | 本机 |
| 联系 | GitHub、联系我 | .bio-head a | 跳转 | GitHub 或首页联系区 |
| 项目 | 操作演示 | .bio-grid a | 浏览案例与模拟 | 首页或 cases.html |
| 技能 | 技术名称 | #branches button | 切换证据 | #evidence |
| 经历 | 查看完整工作与实习经历、教育与荣誉 | #roles a | 跳转 | 首页 |
| 导航 | 搜索本站 | #openSearch | 站内检索 | #siteSearch |
| 页尾 | 旅行护照、终端、返回首页 | .island-sign、footer a | 打开面板或跳转 | 本页或首页 |

## 8. 交互与状态

| 状态 | 行为 |
| --- | --- |
| 本机交互 | hire 的五个锚点按 30、60、40、30、20 秒估算，用户自行翻站。专线默认显示三个代表项目，可展开其余四项。退出和打印展示完整项目。 旅行信息只保存在本机，可导出与恢复。 |
| 游览 | 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。 |
| 默认 | 选中首个技术 |
| 打印 | 隐藏导航、互动控件和技能选择器，保留项目、经历和公开联系方式 |

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≤880px | 项目两列，技能说明下移 |
| ≤620px | 单列项目和双列路线 |
| print | A4 简历 |
| ≤900px | 主导航切换为移动菜单 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 招聘路线 | script/guide.js、#connect |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 工作摘要 | .bio-work，必须和首页原文一致 |
| 技能 | script/profile.js 的 groups 与 notes |

## 11. 修改须知

与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。

修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。

修改摘录前核对首页。打印时验证没有裁剪、隐藏元素或多余空白页。 站内转场遵守系统和本地偏好。

修改后同步[页面索引](../README.md)和[变更记录](../../change.md)。
