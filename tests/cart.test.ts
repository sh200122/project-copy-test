import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  CUSTOM_BOARD_PRICE,
  addCartItem,
  createCustomCartItem,
  getCartCount,
  parseCart,
  removeCartItem,
} from "../src/lib/cart.ts";

describe("cart helpers", () => {
  it("creates a custom board item at the default price", () => {
    const item = createCustomCartItem({
      wheel: "cream",
      deck: "oni-mask",
      truck: "black",
      bolt: "black",
    });

    assert.equal(item.kind, "custom");
    assert.equal(item.price, CUSTOM_BOARD_PRICE);
    assert.equal(item.quantity, 1);
    assert.equal(item.id, "custom:cream:oni-mask:black:black");
  });

  it("increments quantity when the same configuration is added again", () => {
    const first = createCustomCartItem({
      wheel: "cream",
      deck: "oni-mask",
      truck: "black",
      bolt: "black",
    });
    const items = addCartItem(addCartItem([], first), first);

    assert.equal(items.length, 1);
    assert.equal(items[0]?.quantity, 2);
    assert.equal(getCartCount(items), 2);
  });

  it("removes an item by id", () => {
    const item = createCustomCartItem({
      wheel: "pink",
      deck: "pink-swirl",
      truck: "black",
      bolt: "black",
    });
    const items = removeCartItem(addCartItem([], item), item.id);

    assert.deepEqual(items, []);
    assert.equal(getCartCount(items), 0);
  });

  it("falls back to an empty cart when storage is invalid", () => {
    assert.deepEqual(parseCart("not-json"), []);
    assert.deepEqual(parseCart(null), []);
  });

  it("keeps valid stored items and drops malformed entries", () => {
    const valid = createCustomCartItem({
      wheel: "cream",
      deck: "oni-mask",
      truck: "black",
      bolt: "black",
    });

    assert.deepEqual(parseCart(JSON.stringify([valid])), [valid]);
    assert.deepEqual(
      parseCart(
        JSON.stringify([
          valid,
          { ...valid, quantity: 0 },
          { ...valid, price: "599" },
        ]),
      ),
      [valid],
    );
  });
});
