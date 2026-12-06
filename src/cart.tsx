import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { cartKey } from "./logic.ts";
import { readCart, writeCart } from "./storage.ts";
import type { CartLine } from "./types.ts";

type CartApi = {
  lines: CartLine[];
  count: number;
  add: (line: CartLine) => void;
  setQty: (slug: string, packKg: number, qty: number) => void;
  remove: (slug: string, packKg: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => readCart());

  useEffect(() => {
    writeCart(lines);
  }, [lines]);

  const api = useMemo<CartApi>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      add: (line) => {
        setLines((current) => {
          const index = current.findIndex((item) => cartKey(item.slug, item.packKg) === cartKey(line.slug, line.packKg));
          if (index === -1) return [...current, { ...line, qty: clampQty(line.qty) }];
          return current.map((item, itemIndex) =>
            itemIndex === index ? { ...item, qty: clampQty(item.qty + line.qty) } : item,
          );
        });
      },
      setQty: (slug, packKg, qty) => {
        setLines((current) =>
          current
            .map((item) => (cartKey(item.slug, item.packKg) === cartKey(slug, packKg) ? { ...item, qty: clampQty(qty) } : item))
            .filter((item) => item.qty > 0),
        );
      },
      remove: (slug, packKg) => {
        setLines((current) => current.filter((item) => cartKey(item.slug, item.packKg) !== cartKey(slug, packKg)));
      },
      clear: () => setLines([]),
    }),
    [lines],
  );

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

function clampQty(qty: number): number {
  if (!Number.isFinite(qty)) return 1;
  return Math.max(1, Math.min(999, Math.round(qty)));
}

export function useCart(): CartApi {
  const value = useContext(CartContext);
  if (!value) throw new Error("Корзина недоступна");
  return value;
}
