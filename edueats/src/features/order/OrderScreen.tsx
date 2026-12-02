import { Redirect, router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { theme } from "@/constants/theme";
import { formatMoney } from "@/utils/formatMoney";
import { StatusTimeline } from "./components/StatusTimeline";
import { useOrderStatus } from "./hooks/useOrderStatus";
import { useOrder } from "./OrderContext";
 
export function OrderScreen() {
  const { order } = useOrder();
  const { stepIndex, isDone } = useOrderStatus();
  if (order === null) return <Redirect href="/" />;
 
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Đặt món thành công</Text>
      <View style={styles.card}>
        <Text style={styles.code}>Mã đơn: {order.code}</Text>
        <Text>
          {order.fulfillment === "delivery"
            ? `Giao tới phòng ${order.room}`
            : "Nhận tại quầy"}
        </Text>
        {order.items.map((item) => (
          <Text key={item.key}>
            {item.quantity} x {item.dish.name} (cỡ {item.size})
          </Text>
        ))}
        <Text style={styles.total}>{formatMoney(order.summary.total)}</Text>
      </View>
      <StatusTimeline stepIndex={stepIndex} />
      {isDone && <Text style={styles.title}>Chúc bạn ngon miệng!</Text>}
      <AppButton title="Đặt món khác" onPress={() => router.dismissTo("/")} />
    </ScrollView>
  );
}
 
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg, gap: theme.spacing.lg },
  title: { fontSize: 24, fontWeight: "800", color: theme.colors.success },
  card: {
    gap: theme.spacing.sm,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },
  code: { fontSize: 18, fontWeight: "700", color: theme.colors.text },
  total: { fontSize: 20, fontWeight: "800", color: theme.colors.primary },
});
