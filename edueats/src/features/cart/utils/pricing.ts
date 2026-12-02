import type { Fulfillment, PriceSummary } from "@/types/order";
 
export const SHIPPING_FEE = 10000;
export const FREE_SHIP_FROM = 150000;
 
type VoucherResult =
  | { valid: true; discount: number }
  | { valid: false; reason: string };
 
// EDU10: giảm 10%, tối đa 20.000đ, đơn từ 50.000đ
export function checkVoucher(code: string, subtotal: number): VoucherResult {
  if (code !== "EDU10") return { valid: false, reason: "Mã không tồn tại." };
  if (subtotal < 50000) {
    return { valid: false, reason: "Đơn tối thiểu 50.000đ." };
  }
  return { valid: true, discount: Math.min(Math.round(subtotal * 0.1), 20000) };
}
 
export function getSummary(
  subtotal: number,
  fulfillment: Fulfillment,
  voucher: string
): PriceSummary {
  const result = checkVoucher(voucher, subtotal);
  const discount = result.valid ? result.discount : 0; // type narrowing
  const isFreeShip = fulfillment === "pickup" || subtotal >= FREE_SHIP_FROM;
  const shipping = isFreeShip ? 0 : SHIPPING_FEE;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}
