import { useMemo, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { ChipGroup } from "@/components/ChipGroup";
import { SearchBar } from "@/components/SearchBar";
import { CATEGORIES, type CategoryFilter } from "@/constants/categories";
import { theme } from "@/constants/theme";
import { normalizeText } from "@/utils/normalizeText";
import { DishCard } from "./components/DishCard";
import { MenuBanner } from "./components/MenuBanner";
import { DISHES } from "./data/dishes";

export function MenuScreen() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
 
  const visibleDishes = useMemo(() => {
    const key = normalizeText(keyword);
    return DISHES.filter((dish) => {
      const matchCategory = category === "all" || dish.category === category;
      const matchKeyword = normalizeText(dish.name).includes(key);
      return matchCategory && matchKeyword;
    });
  }, [keyword, category]);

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
            <ChipGroup
              options={CATEGORIES}
              selected={category}
              onSelect={setCategory}
            />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="Không tìm thấy món"
            message="Thử từ khóa khác hoặc chọn nhóm Tất cả."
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
