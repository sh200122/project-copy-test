# 技术设计：复刻并修复 LeHua 站点

## Architecture

保留原仓库的 Next.js App Router 结构：

- `src/app/(with-header)/`：首页与带 Header/Footer 的页面
- `src/app/build/`：定制器，URL 查询参数保存部件选择
- `src/slices/`：Prismic Slice
- `src/prismicio.ts`：继续指向仓库 `lehua`

当前工作区的 `AGENTS.md` 约定适用于通用新项目。本次复刻以原站架构为准，购物车用 React Context + `localStorage`，与现有定制器 Context 一致。

复刻落地时保留：

- `AGENTS.md`
- `.trellis/`
- `.cursor/`
- `.codegraph/`

## Boundaries

| 单元 | 职责 | 依赖 |
|------|------|------|
| Prismic 读取 | 首页、商品、队员、定制器、设置 | 公开 CDN API |
| 导航覆盖 | 把 CMS 导航文案映射到本地可用目标 | setting.navigation 文案 |
| 购物车 | 加购、计数、列表、删除、本地持久化 | 定制器当前选择 |
| 链接修补 | 队员空链接、Pink Drop 错链 | 商品名 / skater 文档 |
| SEO | 站点标题与描述 | 本地 LeHua 文案 |
| 弹层 | 不再挂载 GitHub 广告 | layout |

CMS 只读。所有修复都发生在前端。

## Data Flow

1. 页面通过 `createClient()` 读取 Prismic。
2. Header/Footer 渲染导航时，按文案改写 href，不直接使用 CMS 里的 `/`。
3. 商品价格直接格式化 CMS 数字。
4. 定制器 Add to cart 读取 Context 中的当前部件，写入 Cart Context。
5. Cart Context 同步 `localStorage` 键 `lehua-cart`。
6. Header 订阅购物车数量；`/cart` 读取同一份状态。

购物车条目最小字段：

- `id`：配置组合键
- `kind`：`custom` 或 `product`
- `name`
- `price`
- `quantity`
- `wheel` / `deck` / `truck` / `bolt`（定制项）

同一配置再次加购时数量加一。定制板默认价格 `$599`。

## Compatibility

- `/build` 继续使用 `wheel`、`deck`、`truck`、`bolt`
- 默认进入 `/build` 时仍可落到第一套可用配置
- Slice Simulator 与 preview API 保持原样
- 不引入新的 CSS 文件，样式继续用现有 Tailwind

## Trade-offs

- 前端覆盖 CMS 链接：没有仓库写权限，这是能修好线上错链的办法
- Pink Drop 映射到 `pink-swirl`：定制器没有 `pink-drop` uid
- 购物车不用 Zustand：避免为复刻改架构
- 保留 Suburbia 图片：用户已确认视觉素材不动

## Rollback

源码尚未落地。若克隆后需要回退，删除业务源码并保留 Trellis / Cursor 文件即可。购物车只存在浏览器本地，不影响 CMS。

## Verification

- `pnpm install`、`pnpm dev`
- Playwright 覆盖首页、导航锚点、定制器加购、购物车、标题、弹层
- 源码落地后 `codegraph init` / `codegraph explore`
- Open Code Review 扫描业务源码
