import type { Dish } from "./menu";
 
export type DishSize = "S" | "M" | "L";
 
export type CartItem = {
  key: string; // dishId + size, ví dụ "pho-M"
  dish: Dish;
  size: DishSize;
  quantity: number;
  note?: string;
};
