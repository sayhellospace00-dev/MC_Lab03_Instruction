import { FlatList, StyleSheet, View } from "react-native";
import { theme } from "@/constants/theme";
import { DishCard } from "./components/DishCard";
import { MenuBanner } from "./components/MenuBanner";
import { DISHES } from "./data/dishes";

export function MenuScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        data={DISHES}
        keyExtractor={(dish) => dish.id}
        renderItem={({ item }) => <DishCard dish={item} />}
        ListHeaderComponent={
          <MenuBanner title="Hôm nay ăn gì?" subtitle="Đặt trước, khỏi xếp hàng" />
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  list: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 120,
  },
});
