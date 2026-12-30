# 复刻并修复 LeHua 站点

## Goal

把 https://lehua.netlify.app/ 复刻到当前目录，形成可本地运行的 LeHua 滑板站，并修好购物车、导航、价格、SEO 和错误跳转，让演示路径可以走通。

用户价值：本地打开后能浏览首页、进入定制器、把商品加入购物车，并从导航到达对应内容，而不再碰到假购物车和 404。

## Background

- 线上站是 Suburbia 教程克隆，源码仓库 `github.com/sh200122/lehua`，默认分支 `master`
- CMS 为公开 Prismic 仓库 `lehua`，当前工作区没有写权限
- 技术栈保持原项目：Next.js 15 App Router、Prismic Slice Machine、Three.js / R3F、GSAP、Matter.js
- 当前目录已有 Trellis、`.cursor`、`AGENTS.md`，复刻时需要保留
- 用户已确认：复刻后顺手修已知问题；保留 Suburbia 视觉素材；不改写成 `AGENTS.md` 里的 Zustand / TanStack / `src/features` 架构

已用 REA 与 Playwright 复核线上站，证据见 `research/live-site-verification.md`。

## Requirements

### R1. 源码落地

将 `sh200122/lehua@master` 放入当前目录，保留 `AGENTS.md`、`.trellis/`、`.cursor/`、`.codegraph/`。继续读取公开 Prismic 仓库 `lehua`。

### R2. 本地购物车

- Header 购物车展示真实数量，并链接到 `/cart`
- `/build` 的 Add to cart 把当前 `wheel/deck/truck/bolt` 加入本地购物车，定制板默认价格 `$599`
- `/cart` 可查看、删除商品，空购物车有明确空状态
- 购物车数据保存在浏览器本地，刷新后仍在
- 不做支付、登录、库存

### R3. 导航与锚点

无 CMS 写权限，因此在前端覆盖导航目标：

- Customizer → `/build`
- Team → `/#team`
- About → `/#about`
- Shop Boards → `/#drop`
- Header 与 Footer 使用同一套目标

首页对应区块提供这些锚点。`/about`、`/team` 不新建独立页面。

### R4. 定制链接

- 四名队员的 Build their board 在 CMS 链接为空时，跳到 `/build`
- Pink Drop 的 Customize 在前端改为 `/build?wheel=pink&deck=pink-swirl&truck=black&bolt=black`，因为定制器没有 `pink-drop` 板面，现有最接近的是 `pink-swirl`

### R5. 价格

CMS 中的 `599` / `499` 按美元整数展示为 `$599` / `$499`，不再除以 100。

### R6. SEO 与弹层

- 全站默认标题与描述使用 LeHua 品牌，覆盖仍为 Suburbia 的 `setting.site_title`
- `/` 与 `/build` 标题都体现 LeHua
- 移除进入站点后的 GitHub 广告弹层

### R7. 保持原体验

首页 3D、定制器 URL 状态、Slice 内容和 Suburbia 视觉素材保持可用。Logo 内联体积本次不处理。

## Acceptance Criteria

- [ ] 当前目录可 `pnpm install` 且 `pnpm dev` 启动
- [ ] `/` 渲染首页 Hero、Latest Drop、Team；`/build` 可切换部件并同步 URL
- [ ] Header 购物车进入 `/cart`，数量随加购变化，初始为 0
- [ ] 定制器 Add to cart 后，`/cart` 能看到对应配置，删除后数量回落
- [ ] Team / About / Shop Boards / Customizer 分别到达 `/#team`、`/#about`、`/#drop`、`/build`
- [ ] 队员按钮进入 `/build`；Pink Drop Customize 进入 `deck=pink-swirl`
- [ ] 商品价格显示 `$599` 或 `$499`
- [ ] `/` 与 `/build` 的 document title 含 LeHua，不含 Suburbia
- [ ] 停留超过 15 秒不再出现 GitHub 弹层
- [ ] `.trellis/`、`.cursor/`、`AGENTS.md` 仍在
- [ ] 用 Playwright 走通上述主路径；源码落地后再跑 Code Graph 与 Open Code Review

## Out of Scope

- 替换 Suburbia 产品图、页脚图、OG 图
- 真实支付、登录、库存、后台
- 把项目改写成 Zustand + TanStack Query + `src/features`
- 压缩 `Logo.tsx` 内联图
- 修改线上 Prismic 内容
- 新建 `/about`、`/team` 独立页面
