import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { SearchBar } from "@/components/SearchBar";
import { theme } from "@/constants/theme";
import { normalizeText } from "@/utils/normalizeText";
import { DishCard } from "./components/DishCard";
import { MenuBanner } from "./components/MenuBanner";
import { DISHES } from "./data/dishes";

export function MenuScreen() {
  const [keyword, setKeyword] = useState("");
 
  const visibleDishes = DISHES.filter((dish) =>
    normalizeText(dish.name).includes(normalizeText(keyword))
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={visibleDishes}
        keyExtractor={(dish) => dish.id}
        renderItem={({ item }) => <DishCard dish={item} />}
        ListHeaderComponent={
          <View style={styles.header}> 
            <MenuBanner
              title="Hôm nay ăn gì?"
              subtitle="Đặt trước, khỏi xếp hàng"
            />
            <SearchBar value={keyword} onChangeText={setKeyword} />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="Không tìm thấy món"
            message={`Không có món nào khớp với "${keyword}".`}
          />
        }
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  header: { gap: theme.spacing.md },
  list: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 120,
  },
});
