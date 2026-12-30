# 线上站复核记录

目标：https://lehua.netlify.app/  
观察时间：2026-12-29  
工具：REA、Playwright、公开 Prismic API、GitHub 源码快照 `/tmp/lehua-src`

## REA

- 场景捕获 parent：`ev_b8dc07a458232928a1389bea00063744f0757bc6032f1fdb099486468eee7d37`
- 首页被动检查 parent：`ev_8666162af6465a3c512d6f96ed0aadcb5e8b176bf32206e9f125dcb349038f72`
- Bundle 分析 parent：`ev_a86f170eb1628ea0473501053919ae6618c18f09aee696fdd49f635751c3ad03`
- 首页可访问性文本确认：
  - `Cart (1)` → `/`
  - Team / About → `/`
  - Customizer → `/build`
  - 价格 `$5.99` / `$4.99`，星级固定 `37`
  - Pink Drop Customize → `/build?wheel=cream&deck=oni-mask&truck=black&bolt=black`
  - 四名队员 `Build their board` 的 URL 为空
- 定制器可访问性文本确认：`Add to cart` 的 `/url` 为空；`/build` 会写入 `wheel/deck/truck/bolt`
- 首页控制台：headless Chrome 无法创建 WebGL context，属无 GPU 环境限制，不作为站点功能缺陷
- Bundle：分析了 41 个脚本；静态路由发现有限，站点主路径仍以运行时页面为准

## Playwright

- `/` 标题：`LeHua Skateboard`
- `/build` 标题：`Suburbia Skateboards`
- `/build` 会落到 `?wheel=cream&deck=oni-mask&truck=black&bolt=black`
- 主导航 Customizer 可进入定制器
- `/cart`、`/about`、`/team` 均为 404
- 首页链接实测：
  - Team `/`
  - About `/`
  - Shop Boards `/`
  - Cart `/`
  - Pink Drop Customize 指向 oni-mask
  - 队员按钮 href 为空

## Prismic `lehua`

- skateboard 价格：599 / 499 / 499 / 599
- Pink Drop `customizer_link` 指向 `deck=oni-mask`
- 定制器 deck uid 列表没有 `pink-drop`，最接近的粉色板面是 `pink-swirl`
- 四名 skater 的 `customizer_link` 均为 `{link_type: Any}`
- `setting.site_title` = `Suburbia Skateboards`
- navigation：Team `/`、Customizer `/build`、About `/`

## 源码锚点

- `src/components/Header.tsx`：Cart 写死 `href="/"` 与 `Cart (1)`
- `src/app/build/page.tsx`：`Add to cart` 的 `href=""`
- `src/slices/ProductGrid/SkateboardProduct.tsx`：`price / 100`
- `src/app/layout.tsx`：`generateMetadata` 使用 `setting.site_title`；挂载 `Advertisement`
- `src/components/Advertisement.tsx`：15 秒后弹出 GitHub 广告
- `src/components/Footer.tsx`：页脚导航复用 setting.navigation
