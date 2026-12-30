"use client";

import { useRouter } from "next/navigation";
import { FaPlus } from "react-icons/fa6";

import { useCart } from "@/components/CartProvider";
import { createCustomCartItem } from "@/lib/cart";
import { COPY } from "@/lib/copy";

import { useCustomizerControls } from "./context";

export function AddToCartButton() {
  const router = useRouter();
  const { addItem, isHydrated } = useCart();
  const { selectedWheel, selectedDeck, selectedTrucks, selectedBolt } =
    useCustomizerControls();

  const wheel = selectedWheel?.uid;
  const deck = selectedDeck?.uid;
  const truck = selectedTrucks?.uid;
  const bolt = selectedBolt?.uid;
  const canAdd = Boolean(isHydrated && wheel && deck && truck && bolt);

  return (
    <button
      type="button"
      disabled={!canAdd}
      onClick={() => {
        if (!canAdd || !wheel || !deck || !truck || !bolt) {
          return;
        }

        addItem(createCustomCartItem({ wheel, deck, truck, bolt }));
        router.push("/cart");
      }}
      className="button-cutout group mx-4 inline-flex min-h-11 items-center gap-3 bg-gradient-to-b from-brand-lime from-25% to-brand-orange to-75% bg-[length:100%_400%] px-1 py-2.5 text-lg font-bold text-black transition-[filter,background-position] duration-300 hover:bg-bottom disabled:opacity-50"
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      <span className="flex size-6 items-center justify-center transition-transform group-hover:-rotate-[25deg] [&>svg]:h-full [&>svg]:w-full">
        <FaPlus />
      </span>
      <span className="w-px self-stretch bg-black/25" />
      {COPY.addToCart}
    </button>
  );
}
