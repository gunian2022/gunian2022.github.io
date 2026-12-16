# 前端设计规范库 · pages/frontend-style.html

> 9 个设计类目的入口索引：一页一色，用缩略图先看「界面性格」，再点进去动手操作。

---

## 1. 元信息

| 字段 | 内容 |
| --- | --- |
| 工作台封面 | images/library/spec.jpg |
| 页面文件 | [`pages/frontend-style.html`](../../../pages/frontend-style.html) |
| 线上路径 | `/pages/frontend-style.html` |
| 页面类型 | 设计规范库首页（带密码门） |
| `<title>` | 前端设计规范库 · Financial & Enterprise UI |
| 样式文件 | [`pages/css/frontend-hub.css`](../../../pages/css/frontend-hub.css) |
| 脚本文件 | [`pages/js/frontend-hub.js`](../../../pages/js/frontend-hub.js)（搜索 / 筛选）、[`pages/js/frontend-library.js`](../../../pages/js/frontend-library.js)（密码门） |
| 依赖资源 | `images/library/` 的八张本地 JPG 和分层组件 SVG |
| 数据来源 | 静态 HTML |
| 访问控制 | 密码门（`#gate` 的 `data-pw-field="design-PW"`；校验逻辑在 `frontend-hub.js`） |
| 相关资源 | `pages/css/atlas.css`、`css/entry.css`、`pages/css/frontend-doccure.css`、`pages/js/frontend-doccure.js`、`pages/js/frontend-doccure-css.js`、`images/library/stack.svg`、`images/sky/plane.svg`、`images/library/finance.jpg`、`images/library/spec.jpg`、`images/library/ERP.jpg`、`images/library/CRM.jpg`、`images/library/SOP.jpg`、`images/library/BI.jpg`、`images/library/OA.jpg`、`images/library/FIN.jpg` |
| 文档更新 | 2026-12-16 |

## 2. 页面定位

- **给谁看**：需要后台 / 金融 / 企业中后台界面参考的人，以及自己复用设计语言时。
- **核心任务**：先按「皮肤 / 业务系统 / 系统规范」筛选，再点进某个类目看完整组件与交互。
- **产品特征**：每张卡有独立强调色 `--c`，前八类使用对应演示页截图，医疗类使用 CSS 组件预览。

## 3. 页面结构

| # | 区块 | 锚点 / 标识 | 主要内容 | 源码位置 |
| --- | --- | --- | --- | --- |
| 1 | 密码门 | `#gate` | 图标、标题、密码输入、进入、错误提示 | 第 9–18 行 |
| 2 | 站点头 | `.hub-top` | 返回首页、品牌「前端设计规范库」、九个类目、版本 `2026 · v3` | 第 22–32 行 |
| 3 | 首屏 | `.hub-hero` | 眉题、标题「前端设计规范库」、导语、工作台与浏览入口 | 第 35 行 |
| 4 | 工具条 | `.hub-toolbar` | 搜索、5 个筛选（全部 09 / 卡片与皮肤 / 业务系统 / 系统规范 / 医疗模板）、计数 | 第 35 行 |
| 5 | 类目网格 | `.hub-grid` | 9 张 `.hub-card` | 第 37–101 行 |
| 6 | 空态 | `#hubEmpty` | 无匹配提示 + 查看全部 | 第 101 行 |

## 4. 布局

- 卡片默认三列，1050px 以下两列，720px 以下单列。医疗示例根据预览容器宽度换行。

- **容器**：`.hub-main` `width:min(92%,1280px)`；站点头同宽。
- **首屏**　淡紫网格、分层插画、设计工作台与浏览入口。
- **网格**：`.hub-grid` 桌面三列，间距 22px，列表模式为一列。
- **卡片**：上半部为宽高比 1.74 的缩略图舞台，下半部为「编号 / 名称 / 描述 / 标签 / 打开示例」。
- **工具条**：搜索框 + 胶囊筛选按钮横排，窄屏换行。
- **断点**：≤ 1050px 网格两列，≤ 720px 单列，工具条换行。

## 5. 视觉样式

### 5.1 颜色

| 用途 | 变量 / 类名 | 色值 |
| --- | --- | --- |
| 页面底色 | `body.library` | `#f6f7fc` |
| 卡片表面 | `.hub-card` | `#fff` |
| 描边 | `--atlas-line` | `#dfe4f2` |
| 正文 | `--atlas-ink` | `#171d3d` |
| 次要文字 | `--text-2` | `#65727d` |
| 弱化文字 | `--text-3` | `#79858e` |
| 金融类强调 | `.hub-card[--c]` | `#ff2442` |
| ERP 强调 | 同上 | `#2563eb` |
| CRM 强调 | 同上 | `#7c3aed` |
| SOP 强调 | 同上 | `#0d9488` |
| BI 强调 | 同上 | `#22d3ee` |
| OA 强调 | 同上 | `#4f46e5` |
| FIN 强调 | 同上 | `#047857` |
| 系统规范强调 | 同上 | `#64748b` |

### 5.2 字体

| 角色 | 字号 / 字重 | 说明 |
| --- | --- | --- |
| 首屏 `h1` | `clamp(32px,4.3vw,62px)` / 800 | 规范库三字使用紫色 |
| 卡片名称 | 20px / 700 | |
| 卡片描述 | 13px / 400，行高 1.7 | `--text-2` |
| 标签 | 10px / 500 | 胶囊 |
| 编号 | 11px 等宽 | `01`–`08` |

### 5.3 间距与形状

| 项目 | 值 |
| --- | --- |
| 卡片圆角 | 20px |
| 缩略图圆角 | 12px |
| 胶囊 | 999px |
| 卡片内边距 | 13px 13px 21px |
| 网格间距 | 18px |

### 5.4 动效

| 动效 | 触发 | 说明 |
| --- | --- | --- |
| 卡片悬停 | 鼠标移入 | 上浮、淡紫描边、缩略图放大 |
| 筛选 | 搜索 / 分类 | 卡片显隐，计数更新 |
| 密码门 | 解锁 | 遮罩移除，页面淡入 |
| 减弱动效 | `prefers-reduced-motion` | 关闭位移 |

## 6. 组件清单

| 组件 | 关键类名 / 函数 | 说明 |
| --- | --- | --- |
| 工作台快捷入口 | .hub-shortcuts | 直达系统级规范内的设计工作台 |
| 示例目录 | `.layout-switch` | 设计库展示九类示例，提供网格与列表、实际页面缩略图和 18 套医疗演示 |
| 密码门 | `#gate` `.gate-card` `.gate-input` `.gate-btn` | 弱隔离 |
| 站点头 | `.hub-top` `.hub-back` `.hub-brand` `.hub-logo` `.hub-meta` | 返回、品牌、版本 |
| 搜索 | `#hubSearch` `#hubClear` | 搜场景 / 组件关键词 |
| 筛选 | `.hub-filters` `[data-group]` | all / skin / system / spec |
| 计数 | `#hubCount` | 当前可见类目数 |
| 类目卡 | `.hub-card` `.hub-preview` `.hub-no` `.hub-name` `.hub-desc` `.hub-tags` `.hub-go` | 缩略图 + 名称 + 描述 + 标签 |
| 封面图 | `.hub-preview img` | 八张本地演示页截图 |
| 空态 | `#hubEmpty` `#hubReset` | 无匹配 |

## 7. 按钮与入口

| 按钮 / 入口 | 文案 | 类名 / 选择器 | 行为 | 去向 |
| --- | --- | --- | --- | --- |
| 工作台 | 设计工作台 3.0 ↗ | .hub-shortcuts a | 锚点直达 | frontend-spec.html#playground |
| 示例目录 | 列表视图 / 网格视图 | `.layout-switch` | 改变卡片布局，保留检索条件 | 本页 |
| 密码门 | 进入 | `#gateBtn` | 校验密码 | 本页 |
| 返回首页 | ← 返回首页 | `.hub-back` | 跳转 | `../index.html` |
| 搜索 | 搜索场景、组件… | `#hubSearch` | 过滤卡片 | 本页 |
| 清除搜索 | 清除 | `#hubClear` | 清空 | 本页 |
| 筛选 | 全部 09 / 卡片与皮肤 / 业务系统 / 系统规范 | `.hub-filters button` | 分类过滤 | 本页 |
| 类目卡 | 打开示例 ↗ / 查阅规范 ↗ | `.hub-card` | 跳转 | 见下 |
| 金融类 | 打开示例 | `.hub-card` | 跳转 | `frontend-finance.html` |
| ERP / CRM / SOP / BI / OA / 财务 | 打开示例 | `.hub-card` | 跳转 | 对应 `frontend-*.html` |
| 系统规范 | 查阅规范 | `.hub-card` | 跳转 | `frontend-spec.html` |
| 空态 | 查看全部 | `#hubReset` | 重置筛选 | 本页 |

## 8. 交互与状态

- 设计规范库入口更新为设计工作台 3.0，沿用密码门。
- 通过原有密码门后，首屏可直接打开设计工作台。
- 医疗分组显示快速入口。18 套首页使用 `frontend-doccure.js`，配色、对比、组件与源码视图共用选择状态。独立预览的 `frontend-doccure-css.js` 与 CSS 同步。

- **密码门**：`frontend-hub.js` 读取 `window['design-PW']` 校验，成功后移除遮罩与 `gate-locked`。
- **搜索**：匹配名称、描述、标签；与分类筛选叠加。
- **筛选计数**：`#hubCount` 实时更新；无结果显示 `#hubEmpty`。
- **无障碍**：卡片是链接，可键盘 Tab；`aria-pressed` 标筛选选中；缩略图 `aria-hidden="true"`。

## 9. 响应式

| 断点 | 变化 |
| --- | --- |
| `max-width: 1050px` | 网格两列，站点头与工具条收紧 |
| `max-width: 720px` | 单列；工具条纵向；标题字号下调 |

## 10. 内容维护

| 想改什么 | 改哪里 |
| --- | --- |
| 工作台缩略图 | 用实际 #playground 预览更新 images/library/spec.jpg |
| 首屏标题 / 导语 | `.hub-hero` |
| 新增类目 | `.hub-grid` 复制一张 `.hub-card`，改 `href`、`--c`、编号、名称、描述、标签、缩略图类 |
| 缩略图 | 更新 `images/library/*.jpg`，医疗预览由 `.dc-hub-art` 提供。 |
| 筛选分组 | 卡片 `data-group` 与 `.hub-filters` 按钮 |
| 版本号 | `.hub-meta` |

## 11. 修改须知

- 缩略图为 2.0 版本页面实景，保留原有 #playground 入口。
- 工作台锚点与系统级规范页同步。
- **关联文件**：`pages/css/frontend-hub.css`、`pages/js/frontend-hub.js`、`pages/js/frontend-library.js`。
- **一页一色**：新类目必须指定 `--c`，且与目标页面主色一致；不要复用相邻色导致识别困难。
- **缩略图**　只使用本地演示数据的界面截图，替换时保持 822 × 522 比例。
- **密码门**：前端校验仅弱隔离，不记录密码。
- **必须同步**：本文件 + [`docs/change.md`](../../change.md) 的「前端设计规范库」章节；新增类目同步 `docs/design/README.md` 页面索引。
