# AGENTS.md

## Commands
- Install: `pnpm install`
- Dev: `pnpm dev`
- Test: `pnpm test`
- Lint: `pnpm lint && pnpm typecheck`

## Frontend
- 新功能组件放在 `src/features/<feature>/`
- 优先使用 Tailwind，不新增 CSS 文件
- API 请求统一通过 `src/lib/api.ts`
- 状态管理使用 Zustand + TanStack Query

## Backend
- Handler 只做参数校验，业务逻辑放在 `src/services/`
- 数据库操作必须经过 `src/db/` 层
- 错误统一使用 `AppError` 类
- 日志使用结构化格式

## Boundaries
- 不要修改 `generated/` 和 `dist/` 目录
- 不要直接提交 `.env` 文件
- UI 变更后优先使用 Playwright 验证
