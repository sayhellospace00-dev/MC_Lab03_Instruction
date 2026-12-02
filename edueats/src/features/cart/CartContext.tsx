import { createContext, useContext, useState, type ReactNode } from "react";
import type { CartItem, DishSize } from "@/types/cart";
import type { Dish } from "@/types/menu";
import * as cart from "./utils/cart";
 
type CartContextValue = {
  items: CartItem[];
  subtotal: number;
  totalQuantity: number;
  add: (dish: Dish, size?: DishSize, quantity?: number, note?: string) => void;
  change: (key: string, delta: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};
 
const CartContext = createContext<CartContextValue | null>(null);
 
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
 
  const value: CartContextValue = {
    items,
    // Derived data: tính từ items, KHÔNG lưu thêm state
    subtotal: cart.getSubtotal(items),
    totalQuantity: cart.getTotalQuantity(items),
    add: (dish, size, quantity, note) =>
      setItems((current) => cart.addToCart(current, dish, size, quantity, note)),
    change: (key, delta) =>
      setItems((current) => cart.changeQuantity(current, key, delta)),
    remove: (key) => setItems((current) => cart.removeItem(current, key)),
    clear: () => setItems([]),
  };
 
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
 
export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error("useCart phải nằm trong CartProvider");
  }
  return context;
}
