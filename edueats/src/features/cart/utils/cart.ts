import type { CartItem, DishSize } from "@/types/cart";
import type { Dish } from "@/types/menu";
 
export const MAX_PER_ITEM = 10;
 
export const SIZE_EXTRA: Record<DishSize, number> = { S: 0, M: 5000, L: 10000 };
 
export function getUnitPrice(dish: Dish, size: DishSize): number {
  return dish.price + SIZE_EXTRA[size];
}
 
// Tất cả hàm đều trả về mảng MỚI, không sửa mảng cũ
export function addToCart(
  items: CartItem[],
  dish: Dish,
  size: DishSize = "S",
  quantity = 1,
  note?: string
): CartItem[] {
  if (!dish.isAvailable) return items;
  const key = `${dish.id}-${size}`;
  const existed = items.some((item) => item.key === key);
 
  if (!existed) {
    return [
      ...items,
      { key, dish, size, quantity: Math.min(quantity, MAX_PER_ITEM), note },
    ];
  }
  return items.map((item) =>
    item.key === key
      ? {
          ...item,
          quantity: Math.min(item.quantity + quantity, MAX_PER_ITEM),
          note: note ?? item.note,
        }
      : item
  );
}
export function changeQuantity(
  items: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.key === key
        ? { ...item, quantity: Math.min(item.quantity + delta, MAX_PER_ITEM) }
        : item
    )
    .filter((item) => item.quantity > 0);
}
 
export function removeItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}
 
export function getSubtotal(items: CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + getUnitPrice(item.dish, item.size) * item.quantity,
    0
  );
}
 
export function getTotalQuantity(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
