import { Text, View } from "react-native";
import { DISHES } from "@/features/menu/data/dishes";
import { formatMoney } from "@/utils/formatMoney";
 
export default function Index() {
  return (
    <View style={{ flex: 1, padding: 24, gap: 8 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>
        Có {DISHES.length} món
      </Text>
      {DISHES.map((dish) => (
        <Text key={dish.id}>
          {dish.name}: {formatMoney(dish.price)}
        </Text>
      ))}
    </View>
  );
}