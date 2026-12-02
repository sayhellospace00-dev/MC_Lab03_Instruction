import type { CartItem } from "@/types/cart";
import type { Fulfillment, Order, PriceSummary } from "@/types/order";
 
type OrderInput = {
  items: CartItem[];
  fulfillment: Fulfillment;
  room?: string;
  summary: PriceSummary;
};
 
export async function placeOrder(input: OrderInput): Promise<Order> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  if (input.items.length === 0) throw new Error("Giỏ hàng trống.");
  if (input.fulfillment === "delivery" && !input.room) {
    throw new Error("Vui lòng nhập phòng nhận món.");
  }
  const code = "EE" + Math.floor(1000 + Math.random() * 9000);
  return { ...input, code };
}
