# 复刻并修复 LeHua 站点设计

日期：2026-12-29  
状态：待用户审阅书面 spec

## 目标

在当前目录复刻 https://lehua.netlify.app/，保留原 Next.js + Prismic 架构和 Suburbia 视觉素材，并修好购物车、导航、价格、SEO、错链和 GitHub 弹层。

## 背景

线上站可访问路径主要是 `/` 和 `/build`。REA 与 Playwright 复核确认：

- Header `Cart (1)` 回到 `/`
- `/build` 的 Add to cart `href` 为空
- Team / About / Shop Boards 指向 `/`
- `/cart`、`/about`、`/team` 为 404
- 价格显示 `$5.99` / `$4.99`
- `/build` 标题仍是 Suburbia Skateboards
- Pink Drop 定制链接指向 `oni-mask`
- 队员按钮没有链接

Prismic 仓库 `lehua` 只读。定制器 deck 列表没有 `pink-drop`，最接近的是 `pink-swirl`。

## 方案

采用“克隆原仓库 + 前端修补”：

1. 克隆 `sh200122/lehua@master`
2. 保留 Trellis / Cursor / AGENTS.md
3. 继续读公开 Prismic
4. 用本地购物车和锚点导航补齐演示闭环

不采用从零重写，也不改成 Zustand / TanStack 架构。

## 架构

- 首页与内容页：现有 App Router + Slice
- 定制器：继续用 URL 参数和现有 Context
- 购物车：新增 Cart Context，持久化到 `localStorage`
- `/cart`：查看、删除、空状态
- 导航：按文案覆盖 href
- SEO：本地覆盖标题和描述
- 弹层：从 root layout 移除

## 数据流

定制器当前选择 → Add to cart → Cart Context → Header 数量与 `/cart` 列表。刷新后从 `localStorage` 恢复。定制板默认价格 `$599`。同一配置再次加购时数量加一。

## 错误处理

- 空购物车显示空状态和返回商店入口
- 本地存储解析失败时回退为空购物车
- Prismic 读取失败时保持原项目的错误表现

## 测试

- Playwright 走通首页、导航、定制器、购物车
- 源码落地后用 Code Graph 定位改动符号
- Open Code Review 扫描业务源码

## 非目标

替换 Suburbia 图片、真实支付登录、独立 About/Team 页、压缩 Logo、改写项目架构。

## 验收

本地可运行；购物车可用；导航到达对应锚点或 `/build`；价格为 `$599` / `$499`；标题为 LeHua；无 GitHub 弹层；Pink Drop 进入 `pink-swirl`；队员按钮进入 `/build`。
