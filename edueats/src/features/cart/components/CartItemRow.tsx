import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { QuantityStepper } from "@/components/QuantityStepper";
import { theme } from "@/constants/theme";
import type { CartItem } from "@/types/cart";
import { formatMoney } from "@/utils/formatMoney";
import { getUnitPrice, MAX_PER_ITEM } from "../utils/cart";

type CartItemRowProps = {
  item: CartItem;
  onChange: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
};
 
export function CartItemRow({ item, onChange, onRemove }: CartItemRowProps) {
  const unitPrice = getUnitPrice(item.dish, item.size);
  return (
    <View style={styles.row}>
      <Image source={item.dish.image} style={styles.image} />
      <View style={styles.body}>
        <View style={styles.line}>
          <Text style={styles.name}>
            {item.dish.name} (cỡ {item.size})
          </Text>
          <Pressable onPress={() => onRemove(item.key)} hitSlop={10}>
            <Text style={styles.remove}>Xóa</Text>
          </Pressable>
        </View>
        {item.note && <Text style={styles.note}>Ghi chú: {item.note}</Text>}
        <View style={styles.line}>
          <Text style={styles.price}>
            {formatMoney(unitPrice * item.quantity)}
          </Text>
          <QuantityStepper
            value={item.quantity}
            max={MAX_PER_ITEM}
            onDecrease={() => onChange(item.key, -1)}
            onIncrease={() => onChange(item.key, 1)}
          />
        </View>
      </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
  image: { width: 72, height: 72, borderRadius: theme.radius.sm },
  body: { flex: 1, justifyContent: "space-between", gap: theme.spacing.xs },
  line: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  name: { flex: 1, fontSize: 15, fontWeight: "700", color: theme.colors.text },
  note: { fontSize: 13, color: theme.colors.muted },
  remove: { color: theme.colors.danger, fontWeight: "600" },
  price: { fontSize: 15, fontWeight: "700", color: theme.colors.primary },
});

