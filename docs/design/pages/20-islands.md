# 知识群岛 · pages/islands.html

> 六座 Three.js 小岛支持航行、夜航、隐藏坐标和无 WebGL 的简易航线图。

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 分享信息 | head 中的 canonical、Open Graph 和大图卡片，正式地址忽略导览参数 |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js、script/quality.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 本地航海志 | js/logbook.js，使用到访记录、信件和航线数据 |
| 场景交互 | css/life.css、script/life.js，本地保存偏好和橘猫状态 |
| 页面文件 | [pages/islands.html](../../../pages/islands.html) |
| 线上路径 | /pages/islands.html |
| 标题 | 知识群岛 · Bayson Island |
| 公共资源 | css/sky.css、css/island-ui.css、script/island-ui.js、images/sky/mark.svg、images/sky/plane.svg |
| 独立资源 | css/voyage.css、js/voyage.js |
| 第三方库 | 本地 js/vendor/three/three.min.js，r149 |
| 数据来源 | js/voyage.js 的 destinations 与本机到访记录 |
| 访问控制 | 公开静态页面 |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

六座 Three.js 小岛支持航行、夜航、隐藏坐标和无 WebGL 的简易航线图。提供空间导航和普通链接两种入口。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 路线导览 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前 |
| 2 | 海面 | #ocean、#sea | 岛屿、小船、海水、鲸鱼与海豚 | main |
| 3 | 停靠点 | #ports | 投影标签和到访状态 | addPort() |
| 4 | 工具栏 | .map-tools | 品牌、昼夜、暂停、航海志和航线 | main |
| 5 | 标题与方向 | .map-title、.wind | 计数与指南针 | main |
| 6 | 海上物件 | #bottle、#treasure | 漂流瓶和宝箱 | main |
| 7 | 靠岸卡 | .port-panel | 当前目的地与上岛链接 | paint() |
| 8 | 航线表 | #atlas | 岛名与直接链接 | #locations |
| 9 | 签名条与页脚 | .island-sign、footer | 护照、终端、首页与小屋 | body 尾部 |
| 10 | 航海志与邮局 | #log、#mail | 进度、纪念品、海报和信件 | js/logbook.js |
| 11 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

- 旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。
- 游览模式在海面上方显示进度，海面按可用高度调整。
- 航海志、明信片预览、时光邮局使用原生对话框，纪念品按三列排列。
整屏正交投影，岛名用 DOM 按钮覆盖相机投影。工具栏在上方，底部靠岸卡宽度为 min(590px, 92%)。无 WebGL 时显示两列列表。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 旅行中心选中项 | --isle-sea | #195ac8 |
| 导览主按钮 | --tour-action | #245feb |
| 邮局和宝箱 | --post-ink、--treasure | #12599e、#fcbd55 |
| 场景 | --apricot、--sky-deep | #ec9141、#102a56 |
| 海图 | --ocean | #73d6e3 |
| 正文 | --map-ink | #11345a |
| 夜航底色 | .ocean.moonlit | #0b3669 |
| 到访 | #ports .visited:before | #10c28b |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 标题 | clamp(26px,3vw,48px) | 主标题 |
| 标记 | 11px / 700 | Consolas，港口编号与方位 |
| 岛名 | 13px / 650 | 主站字体 |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 海面 | 100svh，最低 640px |
| 靠岸卡 | 24px 圆角，17px 20px 内边距 |
| 标签 | 22px 圆角 |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 海面 | 可见时 | 鲸鱼和海豚浮出水面，海上纪念物轻微漂浮 |
| 航行 | 选择目的地 | 按避障路径插值，靠岸前禁用上岛 |
| 海风 | 场景可见时 | 海浪、海鸟、船身起伏 |
| 夜航 | 切换昼夜 | 月光、旋转灯塔与萤火虫 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 旅行中心 | #islePanel、Isle.open() | 知识群岛增加画质档位、旅行中心、站内搜索与星空邮局直达 |
| 游客导航 | #tourGuide、preview()、bookmark() | 小岛漫游第 4 站，提示夜航与漂流瓶，支持结束游览 |
| 轨迹 | BayVoyage、land()、trace() | 到访时记录最近 80 次停靠 |
| 时光邮局 | #mail、persist() | 本地信件和备份 |
| 海报 | #postcard | Canvas 生成带航线与日期的 PNG |
| 小岛偏好与橘猫 | #seasons、#catDialog、.pocket-cat | 调整季节与动效，记录上次访问、投喂、服饰和亲密度 |
| 航线 | course()、beginSailing() | 绕开岛屿，生成航线 |
| 模型 | figure()、islands | 按材质合并几何体 |
| 航行状态 | travel()、arrive()、paint() | 到访、解锁、刷新 |
| 共同操作 | .island-sign | 签名、旅行护照与终端 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 当前站序号 | .tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 海面 | 捡起漂流瓶、开启宝箱 | .sea-find | 收藏纪念品 | #log |
| 航行 | 航海志 | #logbook | 查看航程 | #log |
| 明信片 | 制作航海明信片、下载 PNG 明信片 | #cardMaker、#downloadCard | 制作并下载 | 本机 |
| 邮局 | 邮局、时光邮局 | #post、#sendLater | 打开 | #mail |
| 信件 | 封存信件、导入备份、拆信、备份、删除 | #mailForm、#mailList | 本地保存与恢复 | JSON 或浏览器 |
| 偏好 | 小岛偏好 | #journal .journal-actions | 打开 | #seasons |
| 橘猫 | 喂小鱼、摸摸头、换装 | #catDialog | 更新本地状态 | 达到三次互动后可去小游戏 |
| 首页 | bayson. | .nav-logo | 返回 | ../index.html |
| 天气 | 夜航、日航 | #weather | 切换光照 | 本页 |
| 动画 | 暂停动画、开始动画 | #soundless | 切换动画 | 本页 |
| 菜单 | 航线表 | #routes | 打开 | #atlas |
| 港口 | 六座岛与星愿湾 | #ports button | 启航 | 靠岸卡 |
| 靠岸 | 上岛 ↗ | #disembark | 打开目的地 | destinations |
| 航线 | 直接打开 ↗ | #locations a | 跳过航行 | 对应页面 |
| 页脚 | 返回首页、拆解小屋 | footer a | 跳转 | 首页、semantic-space.html |
| 签名 | 旅行护照、>_ 终端 | .island-sign button | 打开面板 | 本页 |

## 8. 交互与状态

| 状态 | 行为 |
| --- | --- |
| 本机交互 | 知识群岛增加画质档位、旅行中心、站内搜索与星空邮局直达。 旅行信息只保存在本机，可导出与恢复。 自动画质参考设备内存、处理器并发、节流和减少动效偏好，切换后下次加载生效。 |
| 游览 | 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。 |
| 到访 | 三座岛出现宝箱，六座岛开放制卡，星愿湾可进入邮局 |
| 信件 | 本地日期决定开封，到期回访提示。备份为明文，导入校验日期与内容 |
| 初次进入 | 起始停靠内容小屋 |
| 停靠 | 在 bayson.ports 保存到访。到齐六岛后解锁星愿湾，登岛转到首页 #wish |
| 可访问性 | 键盘可选择所有标签，航线表可用 Esc 关闭。减少动态效果默认暂停，离开可见区域暂停渲染 |
| 无 WebGL | 保留到访逻辑和普通链接 |

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≤820px | 纪念物移动到地图上方 |
| ≤520px、355px | 缩小品牌与地图工具栏 |
| 宽高比 < 1.04 | 切换纵向海图 |
| ≤1150px | 缩小标题 |
| ≤700px | 紧凑工具栏、靠岸卡、最低高度 650px |
| ≤365px | 仅保留品牌图标，隐藏罗盘 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 纪念品与信件 | js/logbook.js 中 items、land() 和 render() |
| 季节与橘猫 | script/life.js 中的 season、draw、meet 与 care |
| 坐标与目的地 | js/voyage.js 的 destinations，保留索引顺序 |
| 模型、灯光与水面 | figure()、illuminate()、water |
| 标签及手机排版 | css/voyage.css 和 layout() |

## 11. 修改须知

- 与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。
- 修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。
- 信件与收藏只保存在当前浏览器。日期限制只提供交互体验，避免宣称加密或定时投递。
- 偏好键沿用 bayson. 前缀，不写入远端。交互保留键盘操作及减少动态效果。
调整岛屿位置时检查横竖屏、隐藏岛、实际航行及简易航线图。保留本地 Three.js 和内容小屋双向入口。

修改后同步[页面索引](../README.md)和[变更记录](../../change.md)。
