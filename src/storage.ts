import type { CalcMemory, CartLine, SavedOrder } from "./types.ts";

const CART_KEY = "crost-cart-v1";
const ORDER_KEY = "crost-orders-v1";
const CALC_KEY = "crost-calc-v1";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function readCart(): CartLine[] {
  const parsed = readJson<CartLine[]>(CART_KEY, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(
    (line) =>
      line &&
      typeof line.slug === "string" &&
      typeof line.packKg === "number" &&
      typeof line.qty === "number" &&
      line.qty > 0,
  );
}

export function writeCart(lines: CartLine[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(lines));
}

export function readOrders(): SavedOrder[] {
  const parsed = readJson<SavedOrder[]>(ORDER_KEY, []);
  return Array.isArray(parsed) ? parsed : [];
}

export function saveOrder(draft: Omit<SavedOrder, "id" | "createdAt">): SavedOrder {
  const all = readOrders();
  let id = "";
  do {
    id = `CR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  } while (all.some((order) => order.id === id));
  const order: SavedOrder = {
    ...draft,
    id,
    createdAt: new Date().toISOString(),
  };
  all.unshift(order);
  localStorage.setItem(ORDER_KEY, JSON.stringify(all));
  return order;
}

export function getOrder(id: string | undefined): SavedOrder | undefined {
  if (!id) return undefined;
  return readOrders().find((order) => order.id === id);
}

export function rememberCalc(memory: CalcMemory): void {
  sessionStorage.setItem(CALC_KEY, JSON.stringify(memory));
}

export function recallCalc(): CalcMemory | null {
  try {
    const raw = sessionStorage.getItem(CALC_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CalcMemory;
    if (!parsed?.slug) return null;
    return parsed;
  } catch {
    return null;
  }
}
