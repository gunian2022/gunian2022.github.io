# 从 30 分钟到 3.5 分钟，一次 ERP 核算的重建 · pages/essay-erp.html

> 面对一套没有源码、没有文档的跨境系统，我先追踪一笔账如何变成一张报表。真正耗时的部分藏在按下核算按钮之前。

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 文章来源 | data/posts.js 的 erp、images/essays/erp.jpg，模板 pages/journal.html |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 页面文件 | [pages/essay-erp.html](../../../pages/essay-erp.html) |
| 线上路径 | /pages/essay-erp.html |
| 标题 | 从 30 分钟到 3.5 分钟，一次 ERP 核算的重建 · Bayson Island |
| 公共资源 | css/sky.css、css/life.css、script/life.js、script/island-ui.js、css/island-ui.css、script/sky.js、images/sky/mark.svg、images/sky/plane.svg |
| 独立资源 | css/journal.css、script/journal.js、images/essays/erp.jpg、images/essays/video.jpg、images/essays/listing.jpg、images/essays/house.jpg、images/essays/island.jpg |
| 数据 | data/semantic-space/space.js 的 42 份语料、83 个片段及本页五篇工程手记 |
| 访问控制 | 公开静态页面 |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

面对一套没有源码、没有文档的跨境系统，我先追踪一笔账如何变成一张报表。真正耗时的部分藏在按下核算按钮之前。 本篇有独立分享地址、摘要及预览图。不运行脚本也可阅读静态正文。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 主导航与搜索 | #siteNav、#siteSearch | 站内搜索及公共导航 | main 前 |
| 2 | 游客导航 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前后 |
| 3 | 入口 | .paper-lead | 专栏、图谱与知识手册 | main |
| 4 | 书架 | #garden | 默认隐藏，索引页提供筛选和订阅 | main 内 |
| 5 | 文章列表 | #articles | 独立阅读时隐藏文章列表 | index() |
| 6 | 阅读器 | #reader | 目录、进度、正文、相关推荐 | article() |
| 7 | 知识图谱 | #network | 搜索、追踪、节点详情 | map() |
| 8 | 放大图片 | #imageLens | 截图大图 | main 尾部 |
| 9 | 签名和页脚 | .island-sign、footer | 护照和返回首页 | main 后 |
| 10 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。

游览模式在正文前后显示导览条，随页面滚动，弹窗宽度上限 630px。

列表两列。阅读器为 215px 目录与最大 720px 正文。图谱画布旁配 302px 节点面板。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 旅行中心选中项 | --isle-sea | #195ac8 |
| 导览主按钮 | --tour-action | #245feb |
| 星图 | --star-base | #0d1c31 |
| 连接 | --star-edge | #91bff2 |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 正文 | 15–24px | 默认 17px，行高 2.05 |
| 图片说明 | 13px | 居中 |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 列表 | 36px 列间距 |
| 图谱 | 22px 圆角 |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 进度 | 滚动 | 每帧最多更新一次 |
| 网络 | 拖动和滚轮 | 移动节点或整个视口，按焦点缩放 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 数字花园 | data/posts.js、#garden、script/journal.js | 数字花园提供年份、收藏、历史、续读、代码复制、引用和 RSS |
| 旅行中心 | #islePanel、Isle.open() | 数字花园提供年份、收藏、历史、续读、代码复制、引用和 RSS |
| 游客导航 | #tourGuide、preview()、bookmark() | 三条路线分别进入核算复盘、小屋手记和知识图谱，专注阅读时隐藏导览 |
| 阅读 | go()、track() | 地址路由、定位与记忆 |
| 建图 | connect()、neighbors() | 同主题、文章引用与投影近邻 |
| 检索 | #lookup、#trace | 查全文、广度优先找最短路径 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 书架 | 全部、收藏、最近读过、年份、订阅 RSS | #garden、#gardenYear | 切换索引或订阅 | #articles、feed.xml |
| 阅读 | 收藏、分享文章、复制代码、从头阅读 | #starStory、#shareStory、#essay button、#cont | 本机保存、复制或复位 | 浏览器 |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 游客导航、当前站序号 | #tourOpen、.tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 入口 | 技术文章、知识图谱、知识手册 | .paper-lead a | 切换 | #read、#map、AI.html |
| 目录 | 章节、从头阅读 | #contents、#cont | 定位 | 文章章节 |
| 阅读 | A−、A+、专注阅读 | #smaller、#bigger、#focus | 调整版面 | 正文 |
| 插图 | 放大插图、关闭 | #essay figure button、#imageLens button | 预览原图 | 本页 |
| 延伸 | 试用文中的项目、关联笔记、下一篇 | #related | 跳转 | 案例或图谱 |
| 路径 | 追踪路径 | #from、#to、#trace | 找节点连接 | #traceResult |
| 图谱 | 放大、缩小、复位 | #zoom | 调整视口 | #graph |
| 详情 | 打开原文 | #nodeCard a | 读取原文 | 对应链接 |
| 导航 | 搜索本站 | #openSearch | 站内检索 | #siteSearch |
| 页尾 | 旅行护照、终端、返回首页 | .island-sign、footer a | 打开面板或跳转 | 本页或首页 |

## 8. 交互与状态

| 状态 | 行为 |
| --- | --- |
| 本机交互 | 独立链接和原有哈希入口共享本机收藏、阅读历史和章节偏移。章节直达优先于自动续读，选择从头阅读清除本篇进度。 旅行信息只保存在本机，可导出与恢复。 |
| 游览 | 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。 |
| 阅读 | bayson.read.文章标识 与 bayson.typeSize 记录进度和字号 |
| 图谱 | 55 个节点含 8 个主题。支持键盘选择，搜索无结果显示计数 |
| 文章路由 | #erp、#video、#listing、#house、#island，追加斜线及章节编号可定位小节 |

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≤940px | 单列文章，详情下移 |
| ≤700px | 目录横向滚动，字号控件紧凑 |
| ≤600px | 放大主题标签 |
| ≤900px | 主导航切换为移动菜单 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 数字花园 | data/posts.js、#garden、script/journal.js |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 文章与引用 | data/posts.js 中 IslandPosts 与 refs，运行 node script/build-island.mjs |
| 截图 | images/essays 下的公开演示页面截图 |

## 11. 修改须知

此 HTML 由模板生成。正文或分享信息修改后执行 `node script/build-island.mjs`。检查旧链接 [journal.html#erp](../../../pages/journal.html#erp) 与[关联项目](../../../pages/cases.html#projErp)。

与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。

修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。

图谱通过资料 id 连接已有内容。语料变化时检查引用、链接、数量和质心。简介、示例与原项目交付数据保持区分。 站内转场遵守系统和本地偏好。

修改后同步[页面索引](../README.md)和[变更记录](../../change.md)。
