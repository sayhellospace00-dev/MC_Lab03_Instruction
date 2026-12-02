import type { ImageSourcePropType } from "react-native";
 
// Union of literal types: chỉ nhận đúng 4 giá trị này
export type DishCategory = "rice" | "noodle" | "drink" | "dessert";
 
export interface Dish {
  id: string;
  name: string;
  category: DishCategory;
  price: number;
  rating: number;
  description: string;
  image: ImageSourcePropType;
  isAvailable: boolean;
  badge?: string; // optional: không phải món nào cũng có nhãn
}