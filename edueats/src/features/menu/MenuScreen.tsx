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
import {
  addToCart,
  getSubtotal,
  getTotalQuantity,
} from "@/features/cart/utils/cart";
import type { CartItem } from "@/types/cart";
import type { Dish } from "@/types/menu";
import { normalizeText } from "@/utils/normalizeText";
import { DishCard } from "./components/DishCard";
import { MenuBanner } from "./components/MenuBanner";
import { useMenu } from "./hooks/useMenu";

export function MenuScreen() {
  const { dishes, isLoading, error, retry } = useMenu();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const [items, setItems] = useState<CartItem[]>([]);  

  function handleAdd(dish: Dish) {
    // Functional update: luôn tính từ giỏ hàng mới nhất
    setItems((current) => addToCart(current, dish));
  }
  
  const visibleDishes = useMemo(() => {
    const key = normalizeText(keyword);
    return dishes.filter((dish) => {
      const matchCategory = category === "all" || dish.category === category;
      const matchKeyword = normalizeText(dish.name).includes(key);
      return matchCategory && matchKeyword;
    });
  }, [dishes, keyword, category]);
 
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
        renderItem={({ item }) => <DishCard dish={item} onAdd={handleAdd} />}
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
        quantity={getTotalQuantity(items)}
        subtotal={getSubtotal(items)}
        onPress={() => console.log("Giỏ hàng:", items)}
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
