import { Image, StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
import type { Dish } from "@/types/menu";
import { formatMoney } from "@/utils/formatMoney";
 
type DishCardProps = {
  dish: Dish;
};
 
export function DishCard({ dish }: DishCardProps) {
  return (
    <View style={styles.card}>
      <Image source={dish.image} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {dish.description}
        </Text>
        <View style={styles.row}>
          <Text style={styles.price}>{formatMoney(dish.price)}</Text>
          <Text style={styles.rating}>★ {dish.rating}</Text>
        </View>
      </View>
    </View>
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
  price: { fontSize: 16, fontWeight: "700", color: theme.colors.primary },
  rating: { fontSize: 13, color: theme.colors.muted },
});
