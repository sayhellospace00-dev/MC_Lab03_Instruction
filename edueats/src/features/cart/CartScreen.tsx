import { FlatList, StyleSheet, Text, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { theme } from "@/constants/theme";
import { formatMoney } from "@/utils/formatMoney";
import { useCart } from "./CartContext";
import { CartItemRow } from "./components/CartItemRow";
 
export function CartScreen() {
  const { items, subtotal, change, remove } = useCart();
 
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
        items.length > 0 ? (
          <View style={styles.summary}>
            <Text style={styles.total}>Tạm tính: {formatMoney(subtotal)}</Text>
          </View>
        ) : undefined
      }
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
