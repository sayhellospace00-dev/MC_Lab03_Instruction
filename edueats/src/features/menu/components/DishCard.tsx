import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
import type { Dish } from "@/types/menu";
import { formatMoney } from "@/utils/formatMoney";
 
type DishCardProps = {
  dish: Dish;
  isFavorite: boolean;
  onAdd: (dish: Dish) => void;
  onOpen: (dish: Dish) => void;
  onToggleFavorite: (id: string) => void;
};
 
export function DishCard({
  dish,
  isFavorite,
  onAdd,
  onOpen,
  onToggleFavorite,
}: DishCardProps) {
  const isSoldOut = !dish.isAvailable;

  return (
      <Pressable
        onPress={() => onOpen(dish)}
        style={[styles.card, isSoldOut && styles.soldOut]}
      >
      <Image source={dish.image} style={styles.image} />
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name}>{dish.name}</Text>
          <Pressable onPress={() => onToggleFavorite(dish.id)} hitSlop={10}>
            <Text style={styles.heart}>{isFavorite ? "♥" : "♡"}</Text>
          </Pressable>
        </View>
        {dish.badge && <Text style={styles.badge}>{dish.badge}</Text>}
        <Text style={styles.desc} numberOfLines={2}>
          {dish.description}
        </Text>
        <View style={styles.row}>
          <Text style={styles.price}>{formatMoney(dish.price)}</Text>
          <Text style={styles.rating}>★ {dish.rating}</Text>
          <Pressable
            onPress={() => onAdd(dish)}
            disabled={isSoldOut}
            hitSlop={8}
            style={({ pressed }) => [styles.add, pressed && styles.pressed]}
            >
              <Text style={styles.addText}>{isSoldOut ? "Hết" : "+ Thêm"}</Text>
            </Pressable>
          </View>
        </View>
      </Pressable>
  );
}
 
const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    // Shadow: iOS dùng shadow*, Android dùng elevation
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
    soldOut: { opacity: 0.45 },
  add: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 7,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primarySoft,
  },
  pressed: { opacity: 0.5 },
  addText: { color: theme.colors.primary, fontWeight: "700" },
  image: { width: 104, height: 104, borderRadius: theme.radius.sm },
  body: { flex: 1, gap: theme.spacing.xs },
  name: {
    flexShrink: 1,
    fontSize: 17,
    fontWeight: "700",
    color: theme.colors.text,
  },
  desc: { fontSize: 13, color: theme.colors.muted },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "auto",
  },
  heart: { fontSize: 20, color: theme.colors.danger },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.radius.sm,
    overflow: "hidden",
    fontSize: 11,
    fontWeight: "700",
    color: theme.colors.success,
    backgroundColor: "#DCFCE7",
  },
  price: { fontSize: 16, fontWeight: "700", color: theme.colors.primary },
  rating: { fontSize: 13, color: theme.colors.muted },
});
