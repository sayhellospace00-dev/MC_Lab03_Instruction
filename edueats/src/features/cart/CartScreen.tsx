import { router } from "expo-router";
import { FlatList, StyleSheet } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { theme } from "@/constants/theme";
import { useOrder } from "@/features/order/OrderContext";
import type { Order } from "@/types/order";
import { useCart } from "./CartContext";
import { CartItemRow } from "./components/CartItemRow";
import { CheckoutPanel } from "./components/CheckoutPanel";
 
export function CartScreen() {
  const { items, change, remove, clear } = useCart();
  const { setOrder } = useOrder();
 
  function handleSuccess(order: Order) {
    setOrder(order);
    clear();
    router.replace("/order");
  }
 
  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.key}
      renderItem={({ item }) => (
        <CartItemRow item={item} onChange={change} onRemove={remove} />
      )}
      ListEmptyComponent={
        <EmptyState title="Giỏ hàng trống" message="Quay lại chọn món nhé." />
      }
      ListFooterComponent={
        items.length > 0 ? <CheckoutPanel onSuccess={handleSuccess} /> : undefined
      }
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
      style={styles.screen}
      contentContainerStyle={styles.list}
    />
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  list: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 60,
  },
  summary: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
  total: { fontSize: 18, fontWeight: "800", color: theme.colors.text },
});
