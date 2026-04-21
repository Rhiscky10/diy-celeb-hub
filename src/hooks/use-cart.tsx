import * as React from "react";
import type { CartItem } from "@/types/diy";
import { packages } from "@/data/packages";

type CartContextValue = {
  items: CartItem[];
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartContext = React.createContext<CartContextValue | null>(null);
const STORAGE_KEY = "dch_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const add = React.useCallback((id: string, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.packageId === id);
      if (existing) {
        return prev.map((i) =>
          i.packageId === id ? { ...i, quantity: i.quantity + qty } : i,
        );
      }
      return [...prev, { packageId: id, quantity: qty }];
    });
  }, []);

  const remove = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.packageId !== id));
  }, []);

  const setQty = React.useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.packageId !== id));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.packageId === id ? { ...i, quantity: qty } : i)),
    );
  }, []);

  const clear = React.useCallback(() => setItems([]), []);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => {
    const pkg = packages.find((p) => p.id === i.packageId);
    return sum + (pkg ? pkg.price * i.quantity : 0);
  }, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, setQty, clear, count, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
