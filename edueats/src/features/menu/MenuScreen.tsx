import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { AppButton } from "@/components/AppButton";
import { EmptyState } from "@/components/EmptyState";
import { ChipGroup } from "@/components/ChipGroup";
import { SearchBar } from "@/components/SearchBar";
import { CATEGORIES, type CategoryFilter } from "@/constants/categories";
import { theme } from "@/constants/theme";
import { CartBar } from "@/features/cart/components/CartBar";
import { useCart } from "@/features/cart/CartContext";
import type { Dish } from "@/types/menu";
import type { CartItem } from "@/types/cart";
import { normalizeText } from "@/utils/normalizeText";
import { DishCard } from "./components/DishCard";
import { MenuBanner } from "./components/MenuBanner";
import { useMenuContext } from "./MenuContext";
import { useMenu } from "./hooks/useMenu";

export function MenuScreen() {
  const { dishes, isLoading, error, retry } = useMenu();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const { add, subtotal, totalQuantity } = useCart();
  const { selectDish, favoriteIds, toggleFavorite } = useMenuContext();
 
  function handleOpen(dish: Dish) {
    selectDish(dish);
    router.push("/dish");
  }

  const visibleDishes = useMemo(() => {
    const key = normalizeText(keyword);
    return dishes.filter((dish) => {
      const matchCategory =
        category === "all" ||
        (category === "favorite"
          ? favoriteIds.includes(dish.id)
          : dish.category === category);
      const matchKeyword = normalizeText(dish.name).includes(key);
      return matchCategory && matchKeyword;
    });
  }, [dishes, keyword, category, favoriteIds]);
 
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text>Đang tải thực đơn...</Text>
      </View>
    );
  }
 
  if (error !== null) {
    return (
      <View style={styles.center}>
        <EmptyState title="Không tải được thực đơn" message={error} />
        <AppButton title="Thử lại" onPress={retry} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={visibleDishes}
        keyExtractor={(dish) => dish.id}
        renderItem={({ item }) => (
          <DishCard
            dish={item}
            isFavorite={favoriteIds.includes(item.id)}
            onAdd={add}
            onOpen={handleOpen}
            onToggleFavorite={toggleFavorite}
          />
        )}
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
      <CartBar
        quantity={totalQuantity}
        subtotal={subtotal}
        onPress={() => router.push("/cart")}
      />
    </View>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  header: { gap: theme.spacing.md },
  list: {
    padding: theme.spacing.lg,
    gap: theme.spacing.md,
    paddingBottom: 120,
  },
});
