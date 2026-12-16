# 海湾工作室 · pages/room.html

> 在三维房间里探索九个物件，切换昼夜、旋转视角和玩接信游戏。

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 分享信息 | head 中的 canonical、Open Graph 和大图卡片，正式地址忽略导览参数 |
| 旅行中心与离线 | script/isle.js、css/isle.css、data/posts.js、manifest.webmanifest、sw.js、offline-assets.js、script/quality.js |
| 游客导览 | css/guide.css、script/guide.js、images/sky/guide.svg |
| 页面文件 | [pages/room.html](../../../pages/room.html) |
| 线上路径 | /pages/room.html |
| 标题 | 海湾工作室 · Bayson Island |
| 公共资源 | css/sky.css、css/life.css、script/life.js、script/island-ui.js、css/island-ui.css、script/sky.js、images/sky/mark.svg、images/sky/plane.svg |
| 独立资源 | css/room.css、script/room.js |
| 本地库 | js/vendor/three/three.min.js |
| 数据 | 工作室建模与游戏均为本地程序绘制 |
| 访问控制 | 公开静态页面 |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

在三维房间里探索九个物件，切换昼夜、旋转视角和玩接信游戏。可从主导航和首页对应区块进入。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 主导航与搜索 | #siteNav、#siteSearch | 站内搜索及公共导航 | main 前 |
| 2 | 游客导航 | .tour-strip、#tourGuide | 当前站、游览提示和路线选择 | 主内容前后 |
| 3 | 场景 | #doll、#roomStage | 正交相机、房间与窗景 | main |
| 4 | 视角与物件 | .room-tools、#roomList | 九个键盘可达按钮 | .dollhouse |
| 5 | 小游戏 | #minigame、#catcher | 接住十二封信 | main 尾部 |
| 6 | 签名和页脚 | .island-sign、footer | 护照和返回首页 | main 后 |
| 7 | 旅行中心 | #islePanel、.isle-tools | 岛屿地图、旅行纪念册、数据与离线 | script/isle.js |

## 4. 布局

旅行中心采用原生对话框，宽度上限 914px，高度上限 90dvh，地图默认每行五处地标。

游览模式在正文前后显示导览条，随页面滚动，弹窗宽度上限 630px。

主栏最大宽度 1160px。舞台高度限制在 620 到 890px，左上角为标题，右上角为照明按钮，底部物件菜单居中。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 旅行中心选中项 | --isle-sea | #195ac8 |
| 导览主按钮 | --tour-action | #245feb |
| 字色 | --room-ink | #422e42 |
| 强调 | --room-accent | #bc5539 |
| 夜景 | --room-night | #161933 |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 标题 | 23–39px | 主站字体 |
| 物品 | 14px / 600 | 编号等宽 |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 舞台 | 30px 圆角 |
| 物品 | 13px 圆角 |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 地图 | 指向地标、夜间打开 | 图标轻微上移、流星划过，支持减少动态效果 |
| 游客导航 | 打开路线面板 | 230ms 淡入，尊重系统和本机动效偏好 |
| 镜头 | 拖动 | 限制水平角度 |
| 呼吸 | 可见时 | 减少动态效果时暂停 |
| 游戏 | 点击开始 | 按时间步更新 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 旅行中心 | #islePanel、Isle.open() | 海湾工作室支持自动、省电与精细画质，进入地图和旅行纪念册 |
| 游客导航 | #tourGuide、preview()、bookmark() | 小岛漫游第 1 站，引导体验窗户、橘猫与知识图谱 |
| 场景 | position()、hit() | 相机与物件拾取 |
| 天气 | sky()、refresh | 本地季节与灯光 |
| 游戏 | loop()、paint() | 碰撞及得分 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 旅行 | 岛屿地图、旅行纪念册、数据与离线 | .isle-tools、#isleExit | 打开对应面板、关闭 | #islePanel |
| 导览 | 上一站、返回原站、下载纪念票 | .tour-previous、.tour-back、.tour-foot | 切换站点或保存 PNG | 导览面板、当前路线 |
| 搜索 | / 或 Ctrl / ⌘ + K | #siteSearch | 按正文或标题查找 | 公开页面 |
| 导览 | 游客导航、当前站序号 | #tourOpen、.tour-position | 切换路线、查看站点与预计时间 | #tourGuide |
| 行程 | 下一站或结束游览、退出导览 | .tour-strip .tour-action、.tour-exit | 继续、到站或收起并保留进度 | 下一站、结束面板或本页 |
| 照明 | 打开夜灯、切到白天 | #roomClock | 切换灯光 | 场景 |
| 相机 | 复位 | #roomReset | 恢复角度与时段 | 场景 |
| 物件 | 电脑、书架、奖杯、相框、信封 | #roomList | 跳转 | 项目、知识手册、荣誉、校园和联系 |
| 互动 | 窗户、橘子、游戏机、四季 | #roomList | 调整环境或打开对话框 | 本页 |
| 游戏 | 开始游戏、暂停、继续、再来一轮 | #playMail | 操作帆船 | #catcher |
| 导航 | 搜索本站 | #openSearch | 站内检索 | #siteSearch |
| 页尾 | 旅行护照、终端、返回首页 | .island-sign、footer a | 打开面板或跳转 | 本页或首页 |

## 8. 交互与状态

| 状态 | 行为 |
| --- | --- |
| 本机交互 | 海湾工作室支持自动、省电与精细画质，进入地图和旅行纪念册。 旅行信息只保存在本机，可导出与恢复。 自动画质参考设备内存、处理器并发、节流和减少动效偏好，切换后下次加载生效。 |
| 游览 | 匹配 tour 参数时显示当前站。退出保留本机进度和原页面锚点，到达终点后主动结束才清除该路线的进度。 |
| 无 WebGL | 简易工作室保留全部入口 |
| 游戏 | 方向键或指针移动，bayson.mailBest 保存最高分，Esc 关闭 |
| 灯光 | 初始读取首页时段，房间内可独立切换 |

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| ≤760px | 岛屿地图改为三列，导览中滚动可见小罗盘 |
| ≤760px | 导览提示移到第二行，保留路线入口和退出按钮 |
| ≤990px | 菜单隐藏序号 |
| ≤730px | 底部改成三列三行 |
| ≤365px | 照明控件纵排 |
| ≤900px | 主导航切换为移动菜单 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 旅行和离线 | script/isle.js、script/build-island.mjs，更新后重新生成缓存清单 |
| 游览顺序与提示 | script/guide.js 中的 routes |
| 物品与路由 | script/room.js 的 actions 和 pick |
| 窗景与模型 | sky()、mesh()、box()、oval() |

## 11. 修改须知

与[旅行中心和离线阅读](../README.md#旅行中心和离线阅读)共用本机数据，验证断网、未授权存储和窄屏访问。

修改导览时同步[公共路线说明](../README.md#游客导航)，保留普通访问及原页面锚点。

修改模型时核对拾取区域、窄屏和简易模式。#game 可直接打开小游戏。 站内转场遵守系统和本地偏好。

修改后同步[页面索引](../README.md)和[变更记录](../../change.md)。
