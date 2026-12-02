import type { Dish } from "@/types/menu";
import { DISHES } from "../data/dishes";
 
// Đổi thành true để thử màn hình lỗi
const SIMULATE_ERROR = false;
 
export async function fetchMenu(): Promise<Dish[]> {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (SIMULATE_ERROR) {
    throw new Error("Không kết nối được căng tin.");
  }
  return DISHES;
}
