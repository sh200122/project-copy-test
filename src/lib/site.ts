export const SITE_TITLE = "LeHua 滑板";
export const SITE_DESCRIPTION =
  "不只是一块板，是你的板。设计一块和你滑过的地方一样真实的滑板。";

export const NAV_HREFS: Record<string, string> = {
  Team: "/#team",
  Customizer: "/build",
  About: "/#about",
  团队: "/#team",
  定制: "/build",
  关于: "/#about",
};

export const PINK_DROP_CUSTOMIZER_HREF =
  "/build?wheel=pink&deck=pink-swirl&truck=black&bolt=black";

export const DEFAULT_CUSTOMIZER_HREF = "/build";

export function resolveNavHref(label: string | null | undefined, fallback = "/"): string {
  if (!label) {
    return fallback;
  }

  return NAV_HREFS[label] ?? fallback;
}

export function formatUsdPrice(price: number): string {
  return `$${price}`;
}
