"use client";

import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  addCartItem,
  getCartCount,
  readCartFromStorage,
  removeCartItem,
  writeCartToStorage,
} from "@/lib/cart";
import type { CartItem } from "@/lib/cart";

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  isHydrated: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setItems(readCartFromStorage());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    writeCartToStorage(items);
  }, [isHydrated, items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: getCartCount(items),
      isHydrated,
      addItem: (item) => {
        if (!isHydrated) {
          return;
        }
        setItems((current) => addCartItem(current, item));
      },
      removeItem: (id) => {
        if (!isHydrated) {
          return;
        }
        setItems((current) => removeCartItem(current, id));
      },
    }),
    [isHydrated, items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
