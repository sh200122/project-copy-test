export const CART_STORAGE_KEY = "lehua-cart";
export const CUSTOM_BOARD_PRICE = 599;

export type CartItem = {
  id: string;
  kind: "custom" | "product";
  name: string;
  price: number;
  quantity: number;
  wheel?: string;
  deck?: string;
  truck?: string;
  bolt?: string;
};

export type CustomCartSelection = {
  wheel: string;
  deck: string;
  truck: string;
  bolt: string;
};

export function createCustomCartItem(selection: CustomCartSelection): CartItem {
  const { wheel, deck, truck, bolt } = selection;
  return {
    id: `custom:${wheel}:${deck}:${truck}:${bolt}`,
    kind: "custom",
    name: `${deck.replace(/-/g, " ")} custom`,
    price: CUSTOM_BOARD_PRICE,
    quantity: 1,
    wheel,
    deck,
    truck,
    bolt,
  };
}

export function addCartItem(items: CartItem[], item: CartItem): CartItem[] {
  const existing = items.find((entry) => entry.id === item.id);
  if (!existing) {
    return [...items, { ...item, quantity: item.quantity || 1 }];
  }

  return items.map((entry) =>
    entry.id === item.id
      ? { ...entry, quantity: entry.quantity + (item.quantity || 1) }
      : entry,
  );
}

export function removeCartItem(items: CartItem[], id: string): CartItem[] {
  return items.filter((entry) => entry.id !== id);
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function parseCart(raw: string | null): CartItem[] {
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isCartItem);
  } catch {
    return [];
  }
}

export function readCartFromStorage(): CartItem[] {
  try {
    return parseCart(window.localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function writeCartToStorage(items: CartItem[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Quota or private-mode failures should not break the in-memory cart.
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOptionalString(value: unknown): value is string | undefined {
  return value === undefined || typeof value === "string";
}

function isCartItem(value: unknown): value is CartItem {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    (value.kind === "custom" || value.kind === "product") &&
    typeof value.name === "string" &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    typeof value.quantity === "number" &&
    Number.isInteger(value.quantity) &&
    value.quantity > 0 &&
    isOptionalString(value.wheel) &&
    isOptionalString(value.deck) &&
    isOptionalString(value.truck) &&
    isOptionalString(value.bolt)
  );
}
