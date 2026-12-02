import type { CartItem } from "./cart";
 
export type Fulfillment = "pickup" | "delivery";
 
export type OrderStatus = "received" | "cooking" | "ready" | "done";
export type PriceSummary = {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
};
 
export type Order = {
  code: string;
  items: CartItem[];
  fulfillment: Fulfillment;
  room?: string;
  summary: PriceSummary;
};
