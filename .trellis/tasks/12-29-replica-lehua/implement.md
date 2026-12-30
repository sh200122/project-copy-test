# 执行计划：复刻并修复 LeHua 站点

规划完成且用户明确批准本摘要后，才运行 `task.py start` 并改代码。

## Checklist

1. 克隆 `https://github.com/sh200122/lehua.git` 的 `master` 到临时目录，再把业务文件拷入当前目录。
2. 确认 `AGENTS.md`、`.trellis/`、`.cursor/`、`.codegraph/` 仍在。
3. `pnpm install`。
4. 增加 Cart Context、`/cart` 页面，并改 Header 购物车链接与数量。
5. 把 `/build` 的 Add to cart 改成加购按钮。
6. 覆盖 Header/Footer 导航，并给首页 Latest Drop、About 内容区、Team 加上 `drop` / `about` / `team` 锚点。
7. 修补队员空链接与 Pink Drop 定制链接。
8. 价格改为美元整数显示。
9. 覆盖 metadata 为 LeHua，移除 `Advertisement`。
10. `pnpm dev` 后用 Playwright 按验收标准走查。
11. `codegraph init` 后查询购物车、导航、价格相关符号。
12. Open Code Review 扫描业务目录。
13. `pnpm lint` 与可用的 typecheck。

## Validation Commands

```bash
pnpm install
pnpm dev
pnpm lint
```

Playwright 验收路径：

- `/` 标题含 LeHua
- 点击 Team / About / Shop Boards / Customizer / Cart
- `/build` 加购后进入 `/cart`
- 等待 16 秒确认无 GitHub 弹层

## Risky Files

- 克隆覆盖：先拷到临时目录，避免冲掉 Trellis
- `src/app/layout.tsx`：metadata 与弹层
- `src/components/Header.tsx`、`src/components/Footer.tsx`
- `src/app/build/page.tsx`
- `src/slices/ProductGrid/SkateboardProduct.tsx`
- `src/slices/TeamGrid/` 队员按钮

## Follow-up Before Start

- 用户批准最终规划摘要
- `implement.jsonl` 与 `check.jsonl` 已写入 spec/research 条目
- 批准后再执行 `python3 ./.trellis/scripts/task.py start 12-29-replica-lehua`
