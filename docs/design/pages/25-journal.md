# 技术专栏 · pages/journal.html

> 五篇工程手记、阅读进度和关联 47 份内容的可交互知识图谱。

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 页面文件 | [pages/journal.html](../../../pages/journal.html) |
| 线上路径 | /pages/journal.html |
| 标题 | 技术专栏 · Bayson Island |
| 公共资源 | css/sky.css、css/life.css、script/life.js、script/island-ui.js、css/island-ui.css、script/sky.js、images/sky/mark.svg、images/sky/plane.svg |
| 独立资源 | css/journal.css、script/journal.js、images/essays/erp.jpg、images/essays/video.jpg、images/essays/listing.jpg、images/essays/house.jpg、images/essays/island.jpg |
| 数据 | data/semantic-space/space.js 的 42 份语料、83 个片段及本页五篇工程手记 |
| 访问控制 | 公开静态页面 |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

五篇工程手记、阅读进度和关联 47 份内容的可交互知识图谱。可从主导航和首页对应区块进入。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 主导航与搜索 | #siteNav、#siteSearch | 站内搜索及公共导航 | main 前 |
| 2 | 游客导航 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前后 |
| 3 | 入口 | .paper-lead | 专栏、图谱与知识手册 | main |
| 4 | 文章列表 | #articles | 首篇主推与四篇索引 | index() |
| 5 | 阅读器 | #reader | 目录、进度、正文、相关推荐 | article() |
| 6 | 知识图谱 | #network | 搜索、追踪、节点详情 | map() |
| 7 | 放大图片 | #imageLens | 截图大图 | main 尾部 |
| 8 | 签名和页脚 | .island-sign、footer | 护照和返回首页 | main 后 |

## 4. 布局

游览模式在正文前后显示导览条，随页面滚动，弹窗宽度上限 630px。

列表两列。阅读器为 215px 目录与最大 720px 正文。图谱画布旁配 302px 节点面板。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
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
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 进度 | 滚动 | 每帧最多更新一次 |
| 网络 | 拖动和滚轮 | 移动节点或整个视口，按焦点缩放 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 游客导航 | #tourGuide、preview()、bookmark() | 三条路线分别进入核算复盘、小屋手记和知识图谱，专注阅读时隐藏导览 |
| 阅读 | go()、track() | 地址路由、定位与记忆 |
| 建图 | connect()、neighbors() | 同主题、文章引用与投影近邻 |
| 检索 | #lookup、#trace | 查全文、广度优先找最短路径 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 导览 | 游客导航、当前站序号 | #tourOpen、.tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 入口 | 技术文章、知识图谱、知识手册 | .paper-lead a | 切换 | #read、#map、AI.html |
| 目录 | 章节、继续阅读 | #contents、#cont | 定位 | 文章章节 |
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
| 游览 | 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。 |
| 阅读 | bayson.read.文章标识 与 bayson.typeSize 记录进度和字号 |
| 图谱 | 55 个节点含 8 个主题。支持键盘选择，搜索无结果显示计数 |
| 文章路由 | #erp、#video、#listing、#house、#island，追加斜线及章节编号可定位小节 |

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≤940px | 单列文章，详情下移 |
| ≤700px | 目录横向滚动，字号控件紧凑 |
| ≤600px | 放大主题标签 |
| ≤900px | 主导航切换为移动菜单 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 文章与引用 | script/journal.js 中 posts 和 refs，搜索标题同步 script/sky.js |
| 截图 | images/essays 下的公开演示页面截图 |

## 11. 修改须知

修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。

图谱通过资料 id 连接已有内容。语料变化时检查引用、链接、数量和质心。简介、示例与原项目交付数据保持区分。 站内转场遵守系统和本地偏好。

修改后同步[页面索引](../README.md)和[变更记录](../../change.md)。
