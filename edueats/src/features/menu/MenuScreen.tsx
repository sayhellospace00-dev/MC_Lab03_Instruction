import { FlatList, StyleSheet, View } from "react-native";
import { theme } from "@/constants/theme";
import { DishCard } from "./components/DishCard";
import { DISHES } from "./data/dishes";

export function MenuScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        data={DISHES}
        keyExtractor={(dish) => dish.id}
        renderItem={({ item }) => <DishCard dish={item} />}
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
