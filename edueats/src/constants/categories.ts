import type { DishCategory } from "@/types/menu";
 
export type CategoryFilter = DishCategory | "all";
 
export const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "noodle", label: "Bún phở" },
  { value: "rice", label: "Cơm, bánh mì" },
  { value: "drink", label: "Đồ uống" },
  { value: "dessert", label: "Tráng miệng" },
];
