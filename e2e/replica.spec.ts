import { expect, test } from "@playwright/test";

test("home page shows LeHua branding, dollar prices, and empty cart", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/LeHua/);
  await expect(page.getByRole("heading", { name: "冲出复制街区" })).toBeVisible();
  await expect(page.getByText("$599").first()).toBeVisible();
  await expect(page.getByText("$499").first()).toBeVisible();
  await expect(page.getByText("$5.99")).toHaveCount(0);

  const cart = page.getByRole("link", { name: /购物车 \(0\)/ });
  await expect(cart).toHaveAttribute("href", "/cart");
});

test("navigation links go to local anchors and the customizer", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("navigation", { name: "主导航" });

  await expect(main.getByRole("link", { name: "团队" })).toHaveAttribute(
    "href",
    "/#team",
  );
  await expect(main.getByRole("link", { name: "关于" })).toHaveAttribute(
    "href",
    "/#about",
  );
  await expect(main.getByRole("link", { name: "定制" })).toHaveAttribute(
    "href",
    "/build",
  );
  await expect(page.getByRole("link", { name: "选购滑板" }).first()).toHaveAttribute(
    "href",
    "/#drop",
  );

  await expect(page.locator("#team")).toHaveCount(1);
  await expect(page.locator("#about")).toHaveCount(1);
  await expect(page.locator("#drop")).toHaveCount(1);
});

test("home page hero background uses original graffiti wordmarks", async ({
  page,
}) => {
  await page.goto("/");
  const hero = page.locator('[data-slice-type="hero"]');
  await expect(hero.locator('svg[viewBox="0 0 1440 553"]')).toBeVisible();
  await expect(hero.locator("p", { hasText: "LEHUA" })).toHaveCount(0);
  await expect(hero.locator("p", { hasText: "SKATE" })).toHaveCount(0);
  await expect(
    hero.locator('[aria-hidden="true"]').getByText("滑板"),
  ).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "冲出复制街区" })).toBeVisible();

  const lehuaBox = await hero
    .locator('svg[viewBox="0 0 1440 553"]')
    .evaluate((svg) => {
      const letters = [...svg.querySelectorAll(":scope > g > g")];
      const boxes = letters.map((letter) => {
        const el = letter as SVGGraphicsElement;
        const box = el.getBBox();
        const matrix = el.transform.baseVal.consolidate()?.matrix;
        const corners = [
          [box.x, box.y],
          [box.x + box.width, box.y],
          [box.x, box.y + box.height],
          [box.x + box.width, box.y + box.height],
        ].map(([x, y]) => {
          if (!matrix) return { x, y };
          return {
            x: matrix.a * x + matrix.c * y + matrix.e,
            y: matrix.b * x + matrix.d * y + matrix.f,
          };
        });
        const left = Math.min(...corners.map((corner) => corner.x));
        const right = Math.max(...corners.map((corner) => corner.x));
        const top = Math.min(...corners.map((corner) => corner.y));
        const bottom = Math.max(...corners.map((corner) => corner.y));
        return { left, right, top, bottom };
      });
      const left = Math.min(...boxes.map((box) => box.left));
      const right = Math.max(...boxes.map((box) => box.right));
      const top = Math.min(...boxes.map((box) => box.top));
      const bottom = Math.max(...boxes.map((box) => box.bottom));
      const gaps = boxes.slice(1).map((box, index) => box.left - boxes[index].right);
      return {
        left,
        right,
        top,
        bottom,
        width: right - left,
        height: bottom - top,
        gaps,
      };
    });

  expect(lehuaBox.left).toBeGreaterThanOrEqual(16);
  expect(lehuaBox.right).toBeLessThanOrEqual(860);
  expect(lehuaBox.width).toBeGreaterThanOrEqual(740);
  expect(lehuaBox.top).toBeGreaterThanOrEqual(40);
  expect(lehuaBox.bottom).toBeLessThanOrEqual(340);
  expect(lehuaBox.height).toBeLessThanOrEqual(230);
  for (const gap of lehuaBox.gaps) {
    expect(gap).toBeGreaterThanOrEqual(12);
  }
});

test("home page plays a local Chinese skateboarding video", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("heading", { name: "滑板影像" }).scrollIntoViewIfNeeded();
  const video = page.locator("video");
  await expect(video).toHaveAttribute("src", "/videos/brmxj-skate.mp4");
  await expect(video).toHaveAttribute("poster", "/videos/brmxj-skate.jpg");
  await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0);
});

test("skater and Pink Drop customizer links are usable", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("link", { name: "定制同款" }).first(),
  ).toHaveAttribute("href", "/build");

  const pinkDrop = page.getByRole("heading", { name: "粉色限定" }).locator("..");
  await expect(pinkDrop.getByRole("link", { name: "定制" })).toHaveAttribute(
    "href",
    "/build?wheel=pink&deck=pink-swirl&truck=black&bolt=black",
  );
});

test("customizer can add a board to the cart and remove it", async ({
  page,
}) => {
  await page.goto("/build");
  await expect(page).toHaveTitle(/LeHua/);
  await expect(page).not.toHaveTitle(/Suburbia/);

  await page.getByRole("button", { name: "加入购物车" }).click();
  await expect(page).toHaveURL(/\/cart/);
  await expect(page.getByText("鬼面 定制")).toBeVisible();
  await expect(page.getByText("$599").first()).toBeVisible();
  await expect(page.getByRole("link", { name: /购物车 \(1\)/ })).toBeVisible();

  const cartLayout = await page.evaluate(() => {
    const logo = document.querySelector("header a")?.getBoundingClientRect();
    const heading = document.querySelector("h1")?.getBoundingClientRect();
    if (!logo || !heading) return null;
    return {
      logoBottom: logo.bottom,
      headingTop: heading.top,
      overlaps:
        logo.bottom > heading.top &&
        heading.bottom > logo.top &&
        logo.right > heading.left &&
        heading.right > logo.left,
    };
  });
  expect(cartLayout).not.toBeNull();
  expect(cartLayout?.overlaps).toBe(false);
  expect(cartLayout?.headingTop ?? 0).toBeGreaterThanOrEqual(
    cartLayout?.logoBottom ?? 0,
  );

  await page.getByRole("button", { name: "删除" }).click();
  await expect(page.getByText("购物车是空的")).toBeVisible();
  await expect(page.getByRole("link", { name: /购物车 \(0\)/ })).toBeVisible();
});

test("github advertisement does not appear after 16 seconds", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForTimeout(16000);
  await expect(page.getByText("制作不易，请帮我点亮⭐")).toHaveCount(0);
});
