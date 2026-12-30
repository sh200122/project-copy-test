"use client";

import { Bounded } from "@/components/Bounded";
import { ButtonLink } from "@/components/ButtonLink";
import { useCart } from "@/components/CartProvider";
import { Heading } from "@/components/Heading";
import { COPY, customBoardName, translatePartName } from "@/lib/copy";
import { formatUsdPrice } from "@/lib/site";

export function CartView() {
  const { items, isHydrated, removeItem } = useCart();
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <Bounded className="bg-texture bg-brand-gray max-md:!pt-60 md:!pt-48">
      <Heading as="h1" size="lg" className="mb-8">
        {COPY.cart}
      </Heading>
      {!isHydrated ? null : items.length === 0 ? (
        <div className="space-y-6">
          <p>{COPY.cartEmpty}</p>
          <ButtonLink href="/#drop">{COPY.shopBoards}</ButtonLink>
        </div>
      ) : (
        <div className="space-y-6">
          <ul className="space-y-4">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-3 border-b border-zinc-400 pb-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-sans text-2xl">
                    {item.kind === "custom" && item.deck
                      ? customBoardName(item.deck)
                      : item.name}
                  </p>
                  {item.kind === "custom" ? (
                    <p className="text-sm">
                      {[item.deck, item.wheel, item.truck, item.bolt]
                        .filter(Boolean)
                        .map((value) => translatePartName(value))
                        .join(" / ")}
                    </p>
                  ) : null}
                  <p>
                    {formatUsdPrice(item.price)} × {item.quantity}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="inline-flex min-h-11 min-w-11 items-center self-start underline"
                  style={{ WebkitTapHighlightColor: "transparent" }}
                >
                  {COPY.remove}
                </button>
              </li>
            ))}
          </ul>
          <p className="font-sans text-2xl">
            {COPY.total} {formatUsdPrice(total)}
          </p>
        </div>
      )}
    </Bounded>
  );
}
