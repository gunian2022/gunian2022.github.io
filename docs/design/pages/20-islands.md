# 知识群岛 · pages/islands.html

> 六座 Three.js 小岛支持航行、夜航、隐藏坐标和无 WebGL 的简易航线图。

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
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
| 1 | 海面 | #ocean、#sea | 岛屿、小船和海水 | main |
| 2 | 停靠点 | #ports | 投影标签和到访状态 | addPort() |
| 3 | 工具栏 | .map-tools | 品牌、昼夜、暂停和航线 | main |
| 4 | 标题与方向 | .map-title、.wind | 计数与指南针 | main |
| 5 | 靠岸卡 | .port-panel | 当前目的地与上岛链接 | paint() |
| 6 | 航线表 | #atlas | 岛名与直接链接 | #locations |
| 7 | 签名条与页脚 | .island-sign、footer | 护照、终端、首页与小屋 | body 尾部 |

## 4. 布局

整屏正交投影，岛名用 DOM 按钮覆盖相机投影。工具栏在上方，底部靠岸卡宽度为 min(590px, 92%)。无 WebGL 时显示两列列表。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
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
| 航行 | 选择目的地 | 按避障路径插值，靠岸前禁用上岛 |
| 海风 | 场景可见时 | 海浪、海鸟、船身起伏 |
| 夜航 | 切换昼夜 | 月光、旋转灯塔与萤火虫 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 航线 | course()、beginSailing() | 绕开岛屿，生成航线 |
| 模型 | figure()、islands | 按材质合并几何体 |
| 航行状态 | travel()、arrive()、paint() | 到访、解锁、刷新 |
| 共同操作 | .island-sign | 签名、旅行护照与终端 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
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
| 初次进入 | 起始停靠内容小屋 |
| 停靠 | 在 bayson.ports 保存到访。到齐六岛后解锁星愿湾，登岛转到首页 #wish |
| 可访问性 | 键盘可选择所有标签，航线表可用 Esc 关闭。减少动态效果默认暂停，离开可见区域暂停渲染 |
| 无 WebGL | 保留到访逻辑和普通链接 |

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| 宽高比 < 1.04 | 切换纵向海图 |
| ≤1150px | 缩小标题 |
| ≤700px | 紧凑工具栏、靠岸卡、最低高度 650px |
| ≤365px | 仅保留品牌图标，隐藏罗盘 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 坐标与目的地 | js/voyage.js 的 destinations，保留索引顺序 |
| 模型、灯光与水面 | figure()、illuminate()、water |
| 标签及手机排版 | css/voyage.css 和 layout() |

## 11. 修改须知

调整岛屿位置时检查横竖屏、隐藏岛、实际航行及简易航线图。保留本地 Three.js 和内容小屋双向入口。

修改后同步[页面索引](../README.md)和[变更记录](../../change.md)。
