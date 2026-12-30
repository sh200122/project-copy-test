# 复刻并修复 LeHua 站点 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 LeHua 站复刻到当前目录，并修好购物车、导航、价格、SEO、错链和 GitHub 弹层。

**Architecture:** 克隆 `sh200122/lehua@master`，保留原 Next.js App Router + Prismic 结构。购物车用 React Context + `localStorage`。CMS 只读，所有修复发生在前端。

**Tech Stack:** Next.js 15、React 19、Prismic、Tailwind、Playwright

## Global Constraints

- 保留 `AGENTS.md`、`.trellis/`、`.cursor/`、`.codegraph/`、`.git/`
- 继续读取公开 Prismic 仓库 `lehua`
- 不改写成 Zustand / TanStack / `src/features`
- 保留 Suburbia 视觉素材
- 价格显示 `$599` / `$499`
- Pink Drop 定制链接使用 `/build?wheel=pink&deck=pink-swirl&truck=black&bolt=black`
- 定制板默认价格 `$599`
- 购物车 `localStorage` 键名 `lehua-cart`
- 不提交除非用户要求

---

### Task 1: 源码落地

**Files:**
- Create: 原仓库业务文件（`src/`、`package.json`、`public/` 等）
- Keep: `AGENTS.md`、`.trellis/`、`.cursor/`、`.codegraph/`、`docs/`

- [ ] **Step 1: 克隆到临时目录**

```bash
rm -rf /tmp/lehua-clone
git clone --depth 1 -b master https://github.com/sh200122/lehua.git /tmp/lehua-clone
```

- [ ] **Step 2: 拷入当前目录并保留本地文件**

```bash
rsync -a --exclude '.git' --exclude 'AGENTS.md' /tmp/lehua-clone/ ./
```

- [ ] **Step 3: 安装依赖**

```bash
pnpm install
```

Expected: `package.json`、`src/app/layout.tsx` 存在，且 `AGENTS.md` 仍是工作区原文件。

---

### Task 2: 先写失败的验收测试

**Files:**
- Create: `e2e/replica.spec.ts`
- Create: `playwright.config.ts`
- Modify: `package.json`

- [ ] **Step 1: 写入 Playwright 验收测试**

```ts
import { expect, test } from "@playwright/test";

test("home title, prices, nav, and cart start empty", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/LeHua/);
  await expect(page.getByText("$599").first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Cart \(0\)/ })).toHaveAttribute("href", "/cart");
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Team" })).toHaveAttribute("href", "/#team");
});
```

- [ ] **Step 2: 启动开发服务器并确认测试失败**

```bash
pnpm exec playwright test e2e/replica.spec.ts
```

Expected: FAIL，因为当前仍是假购物车和错误价格。

---

### Task 3: 购物车

**Files:**
- Create: `src/lib/cart.ts`
- Create: `src/components/CartProvider.tsx`
- Create: `src/app/(with-header)/cart/page.tsx`
- Create: `src/app/build/AddToCartButton.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/components/Header.tsx`
- Modify: `src/app/build/page.tsx`

**Interfaces:**
- Produces: `useCart()`, `addItem(item)`, `removeItem(id)`, `itemCount`

- [ ] **Step 1: 实现 cart 存储与 Context**
- [ ] **Step 2: Header 显示真实数量并链到 `/cart`**
- [ ] **Step 3: `/build` Add to cart 写入当前配置**
- [ ] **Step 4: `/cart` 可查看、删除、显示空状态**

---

### Task 4: 导航、锚点、错链、价格、SEO、弹层

**Files:**
- Create: `src/lib/site.ts`
- Modify: `src/components/Header.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `src/slices/ProductGrid/index.tsx`
- Modify: `src/slices/ProductGrid/SkateboardProduct.tsx`
- Modify: `src/slices/TeamGrid/index.tsx`
- Modify: `src/slices/TeamGrid/Skater.tsx`
- Modify: `src/app/(with-header)/page.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/build/page.tsx`

- [ ] **Step 1: 导航覆盖与首页锚点**
- [ ] **Step 2: 队员空链接回落到 `/build`**
- [ ] **Step 3: Pink Drop 链到 `pink-swirl`**
- [ ] **Step 4: 价格按美元整数显示**
- [ ] **Step 5: metadata 使用 LeHua，移除 Advertisement**

---

### Task 5: 验收

- [ ] **Step 1: Playwright 全量验收**
- [ ] **Step 2: `pnpm lint`**
- [ ] **Step 3: `codegraph init` 并查询 Cart / Header / price**
- [ ] **Step 4: Open Code Review 扫描 `src/`**
