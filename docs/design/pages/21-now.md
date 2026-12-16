# 此刻 · Now · pages/now.html

> 近况、年度目标与更新日志，可编辑本机副本和导出公开数据。

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 分享信息 | head 中的 canonical、Open Graph 和大图卡片，正式地址忽略导览参数 |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 场景交互 | css/life.css、script/life.js，本地保存偏好和橘猫状态 |
| 页面文件 | [pages/now.html](../../../pages/now.html) |
| 线上路径 | /pages/now.html |
| 标题 | 此刻 · Now \| Bayson Island |
| 公共资源 | css/sky.css、css/island-ui.css、script/island-ui.js、images/sky/mark.svg、images/sky/plane.svg |
| 独立资源 | css/now.css、script/now.js、data/now.js、images/sky/desk.svg |
| 导航与搜索 | script/sky.js |
| 数据来源 | window.BAYSON_NOW，浏览器副本优先 |
| 访问控制 | 公开静态页面 |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

近况、年度目标与更新日志，可编辑本机副本和导出公开数据。让回访者了解近期开发和站点变化。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 导航与搜索 | #siteNav、#siteSearch | 主站栏目与主题 | main 前 |
| 2 | 游客导航 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前后 |
| 3 | 标题插画 | .now-cover | 日期、日落窗景和人物 | #now |
| 4 | 近况 | #current | 开发、研究、阅读与想法 | draw() |
| 5 | 目标 | #goals | 年度进度与勾选状态 | draw() |
| 6 | 日志 | #updates | 时间与相关链接 | draw() |
| 7 | 签名与页脚 | .island-sign、footer | 护照、终端和首页 | main 尾部 |
| 8 | 编辑器 | #editor | 本机表单、导出和还原 | body 尾部 |
| 9 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

- 旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。
- 游览模式在正文前后显示导览条，随页面滚动，弹窗宽度上限 630px。
- 桌面探索菜单双列，窄屏在折叠导航内显示。签名条人物打开橘猫面板。
主栏沿用 1160px 上限。插画靠右，近况两列，目标与日志整行，编辑器使用原生 dialog。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 旅行中心选中项 | --isle-sea | #195ac8 |
| 导览主按钮 | --tour-action | #245feb |
| 场景 | --apricot、--sky-deep | #ec9141、#102a56 |
| 页面 | --paper、--card | #f7f9fd、#fff |
| 文字 | --ink、--blue | #152340、#2864ee |
| 封面 | .now-cover | #112e69 到 #5458ab |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 正文 | 15px | 主站字体，1.75 行高 |
| 标签 | 13px / 600 | Consolas 与主站字体 |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 封面 | 28px 圆角 |
| 近况卡 | 18px 圆角，25px 28px 内边距 |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 页面转场 | 主站内跳转 | 镜头、翻页、开幕或工具旋转，尊重系统与本地偏好 |
| 签名 | 进入视口 | 手写描边 |
| 页面切换 | 来自其他主导航页面 | 纸飞机飞入，减少动态效果时跳过 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 旅行中心 | #islePanel、Isle.open() | 此刻页同步上线内容，阅读记录为空时单列推荐阅读 |
| 游客导航 | #tourGuide、preview()、bookmark() | 初次来访第 5 站，查看近况后可换线或回首页 |
| 小岛偏好与橘猫 | #seasons、#catDialog、.pocket-cat | 调整季节与动效，记录上次访问、投喂、服饰和亲密度 |
| 展示 | draw() | 用 textContent 填充卡片与日志 |
| 读取 | read() | 按编辑字段组装数据 |
| 进度 | #goals progress | 按完成数更新 |
| 编辑器 | #editor | 本机保存、导出与恢复 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 游客导航、当前站序号 | #tourOpen、.tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 导航 | 快速了解我、3D 工作室、项目模拟器、技术专栏、知识图谱 | .nav-group a | 公开页面跳转 | profile.html、room.html、cases.html、journal.html、journal.html#map |
| 偏好 | 小岛偏好 | #journal .journal-actions | 打开 | #seasons |
| 橘猫 | 喂小鱼、摸摸头、换装 | #catDialog | 更新本地状态 | 达到三次互动后可去小游戏 |
| 近况 | 编辑本机副本 | #editNow | 打开编辑器 | #editor |
| 保存 | 保存本机副本 | #editor form | 写入 bayson.now | 本浏览器 |
| 导出 | 导出 now.js | #exportNow | 保存公开数据脚本 | 下载 |
| 还原 | 还原 | #clearNow | 确认后清空副本 | 公开版本 |
| 航行 | 去航行 ↗ | .now-head a | 前往海图 | islands.html |
| 日志 | 日志条目 | #updates a | 打开关联内容 | 群岛、小屋或项目 |
| 签名 | 旅行护照、>_ 终端 | .island-sign button | 打开面板 | 本页 |
| 首页 | 返回首页 ↑ | footer a | 跳转 | ../index.html |

## 8. 交互与状态

- 站内搜索可按标题打开五篇手记。旅行护照内可调整季节、节日和转场偏好。
| 状态 | 行为 |
| --- | --- |
| 本机交互 | 此刻页同步上线内容，阅读记录为空时单列推荐阅读。 旅行信息只保存在本机，可导出与恢复。 |
| 游览 | 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。 |
| 无副本 | 读取 data/now.js，空字段显示还没有公开记录 |
| 编辑 | 日志留空不添加，目标以 [x] 标记完成。Esc 可关闭编辑器 |
| 存储不可用 | 提示修改只对当前页面生效，仍可下载 |

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≥901px | 探索菜单分两列，限制高度 |
| ≤900px | 收起主导航 |
| ≤720px | 单列、插画下移、日志换行 |
| ≤550px | 签名与弹窗收紧 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 技术专栏标题 | script/sky.js 的 stories，和 script/journal.js 同步 |
| 季节与橘猫 | script/life.js 中的 season、draw、meet 与 care |
| 公开近况 | data/now.js 的 items、date、goals 和 updates |
| 字段名称 | script/now.js 的 labels |
| 插画 | images/sky/desk.svg |

## 11. 修改须知

- 与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。
- 修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。
- 偏好键沿用 bayson. 前缀，不写入远端。交互保留键盘操作及减少动态效果。
本机修改不会写回仓库。发布前检查导出文件内容并替换 data/now.js。日志链接仅接收 draw() 中准许的站内页面。

修改后同步[页面索引](../README.md)和[变更记录](../../change.md)。
