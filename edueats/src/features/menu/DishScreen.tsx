import { Redirect, router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { AppButton } from "@/components/AppButton";
import { ChipGroup } from "@/components/ChipGroup";
import { QuantityStepper } from "@/components/QuantityStepper";
import { theme } from "@/constants/theme";
import { useCart } from "@/features/cart/CartContext";
import { getUnitPrice, MAX_PER_ITEM } from "@/features/cart/utils/cart";
import type { DishSize } from "@/types/cart";
import { formatMoney } from "@/utils/formatMoney";
import { useMenuContext } from "./MenuContext";
 
const SIZES: { value: DishSize; label: string }[] = [
  { value: "S", label: "Nhỏ" },
  { value: "M", label: "Vừa +5.000đ" },
  { value: "L", label: "Lớn +10.000đ" },
];
 
export function DishScreen() {
  const { selectedDish, favoriteIds, toggleFavorite } = useMenuContext();
  const { add } = useCart();
  const [size, setSize] = useState<DishSize>("S");
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
 
  // Hook luôn gọi trước, return sớm đặt sau (Rules of Hooks)
  if (selectedDish === null) return <Redirect href="/" />;
 
  const dish = selectedDish; // sau dòng trên, dish chắc chắn là Dish
  const isFavorite = favoriteIds.includes(dish.id);
  const total = getUnitPrice(dish, size) * quantity;
 
  function handleAdd() {
    add(dish, size, quantity, note.trim() || undefined);
    router.back();
  }
 
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Image source={dish.image} style={styles.image} />
      <View style={styles.titleRow}>
        <Text style={styles.name}>{dish.name}</Text>
        <Pressable onPress={() => toggleFavorite(dish.id)} hitSlop={10}>
          <Text style={styles.heart}>{isFavorite ? "♥" : "♡"}</Text>
        </Pressable>
      </View>
      <Text style={styles.price}>
        {formatMoney(dish.price)}   ★ {dish.rating}
      </Text>
      <Text style={styles.desc}>{dish.description}</Text>
 
      <Text style={styles.label}>Kích cỡ</Text>
      <ChipGroup options={SIZES} selected={size} onSelect={setSize} />
 
      <Text style={styles.label}>Ghi chú cho bếp</Text>
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="Ví dụ: ít cay"
        placeholderTextColor={theme.colors.muted}
        maxLength={60}
        style={styles.input}
      />
      <Text style={styles.counter}>{note.length}/60</Text>
 
      <View style={styles.titleRow}>
        <Text style={styles.label}>Số lượng</Text>
        <QuantityStepper
          value={quantity}
          max={MAX_PER_ITEM}
          onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
          onIncrease={() => setQuantity((q) => q + 1)}
        />
      </View>
      <AppButton
        title={dish.isAvailable ? `Thêm vào giỏ: ${formatMoney(total)}` : "Đã hết món"}
        onPress={handleAdd}
        disabled={!dish.isAvailable}
      />
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 60,
  },
  image: { width: "100%", height: 230, borderRadius: theme.radius.md },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { fontSize: 24, fontWeight: "800", color: theme.colors.text },
  heart: { fontSize: 30, color: theme.colors.danger },
  price: { fontSize: 18, fontWeight: "700", color: theme.colors.primary },
  desc: { fontSize: 15, lineHeight: 22, color: theme.colors.muted },
  label: { fontSize: 16, fontWeight: "700", color: theme.colors.text },
  input: {
    height: 46,
    paddingHorizontal: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
  },
  counter: { textAlign: "right", fontSize: 12, color: theme.colors.muted },
});
