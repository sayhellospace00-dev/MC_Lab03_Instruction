import { View } from "react-native";
import { theme } from "@/constants/theme";
import { DishCard } from "@/features/menu/components/DishCard";
import { DISHES } from "@/features/menu/data/dishes";
 
export default function Index() {
  return (
    <View
      style={{ flex: 1, padding: 16, backgroundColor: theme.colors.background }}
    >
      <DishCard dish={DISHES[0]} />
    </View>
  );
}
