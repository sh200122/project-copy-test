import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  cartAriaLabel,
  customBoardName,
  translateNavLabel,
  translatePartName,
  translateProductName,
} from "../src/lib/copy.ts";

describe("copy helpers", () => {
  it("translates navigation, products, and parts into Chinese", () => {
    assert.equal(translateNavLabel("Team"), "团队");
    assert.equal(translateNavLabel("Customizer"), "定制");
    assert.equal(translateProductName("Pink Drop"), "粉色限定");
    assert.equal(translatePartName("oni-mask"), "鬼面");
    assert.equal(customBoardName("oni-mask"), "鬼面 定制");
    assert.equal(cartAriaLabel(0), "购物车 (0)");
  });
});
