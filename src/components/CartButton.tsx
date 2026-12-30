"use client";

import { ButtonLink } from "@/components/ButtonLink";
import { useCart } from "@/components/CartProvider";
import { cartAriaLabel } from "@/lib/copy";

export function CartButton() {
  const { itemCount } = useCart();
  const label = cartAriaLabel(itemCount);

  return (
    <ButtonLink href="/cart" icon="cart" color="purple" aria-label={label}>
      <span className="md:hidden">{itemCount}</span>
      <span className="hidden md:inline">{label}</span>
    </ButtonLink>
  );
}
