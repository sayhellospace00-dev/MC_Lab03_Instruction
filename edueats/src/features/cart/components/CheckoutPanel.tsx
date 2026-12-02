import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { ChipGroup } from "@/components/ChipGroup";
import { theme } from "@/constants/theme";
import { placeOrder } from "@/features/order/services/orderService";
import type { Fulfillment, Order } from "@/types/order";
import { useCart } from "../CartContext";
import { checkVoucher, getSummary } from "../utils/pricing";
import { SummaryRow } from "./SummaryRow";
 
const FULFILLMENTS: { value: Fulfillment; label: string }[] = [
  { value: "pickup", label: "Nhận tại quầy" },
  { value: "delivery", label: "Giao tới phòng" },
];
 
type CheckoutPanelProps = {
  onSuccess: (order: Order) => void;
};
 
export function CheckoutPanel({ onSuccess }: CheckoutPanelProps) {
  const { items, subtotal } = useCart();
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [room, setRoom] = useState("");
  const [codeInput, setCodeInput] = useState("");
  const [voucher, setVoucher] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
 
  // Derived data: giỏ hàng đổi thì tổng tiền tự tính lại
  const summary = getSummary(subtotal, fulfillment, voucher);
  const voucherResult =
    voucher === "" ? null : checkVoucher(voucher, subtotal);
 
  async function handleOrder() {
    if (fulfillment === "delivery" && room.trim() === "") {
      setError("Vui lòng nhập phòng nhận món.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const order = await placeOrder({
        items,
        fulfillment,
        room: fulfillment === "delivery" ? room.trim() : undefined,
        summary,
      });
      onSuccess(order);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Đặt món thất bại.");
      setIsSubmitting(false);
    }
  }
 
  return (
    <View style={styles.panel}>
      <Text style={styles.label}>Cách nhận món</Text>
      <ChipGroup
        options={FULFILLMENTS}
        selected={fulfillment}
        onSelect={setFulfillment}
      />
      {fulfillment === "delivery" && (
        <TextInput
          value={room}
          onChangeText={setRoom}
          placeholder="Phòng nhận món, ví dụ A204"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
        />
      )}
 
      <Text style={styles.label}>Mã giảm giá</Text>
      <View style={styles.voucherRow}>
        <TextInput
          value={codeInput}
          onChangeText={setCodeInput}
          placeholder="EDU10"
          placeholderTextColor={theme.colors.muted}
          autoCapitalize="characters"
          autoCorrect={false}
          style={[styles.input, styles.flex]}
        />
        <Pressable
          onPress={() => setVoucher(codeInput.trim().toUpperCase())}
          style={styles.apply}
        >
          <Text style={styles.applyText}>Áp dụng</Text>
        </Pressable>
      </View>
      {voucherResult !== null &&
        (voucherResult.valid ? (
          <Text style={styles.success}>Đã áp dụng mã {voucher}.</Text>
        ) : (
          <Text style={styles.error}>{voucherResult.reason}</Text>
        ))}
 
      <SummaryRow label="Tạm tính" value={summary.subtotal} />
      <SummaryRow label="Giảm giá" value={-summary.discount} />
      <SummaryRow label="Phí giao" value={summary.shipping} />
      <SummaryRow label="Tổng cộng" value={summary.total} isTotal />
 
      {error !== null && <Text style={styles.error}>{error}</Text>}
      <AppButton
        title={isSubmitting ? "Đang gửi đơn..." : "Đặt món"}
        onPress={handleOrder}
        disabled={isSubmitting}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  panel: {
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
  label: { fontSize: 16, fontWeight: "700", color: theme.colors.text },
  flex: { flex: 1 },
  input: {
    height: 46,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    color: theme.colors.text,
  },
  voucherRow: { flexDirection: "row", gap: theme.spacing.sm },
  apply: {
    justifyContent: "center",
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.primarySoft,
  },
  applyText: { color: theme.colors.primary, fontWeight: "700" },
  success: { color: theme.colors.success },
  error: { color: theme.colors.danger },
});
