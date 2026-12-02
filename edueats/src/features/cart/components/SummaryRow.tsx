import { StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
import { formatMoney } from "@/utils/formatMoney";
 
type SummaryRowProps = {
  label: string;
  value: number;
  isTotal?: boolean;
};
 
export function SummaryRow({ label, value, isTotal = false }: SummaryRowProps) {
  const sign = value < 0 ? "-" : "";
  return (
    <View style={styles.row}>
      <Text style={[styles.text, isTotal && styles.total]}>{label}</Text>
      <Text style={[styles.text, isTotal && styles.total]}>
        {sign}
        {formatMoney(Math.abs(value))}
      </Text>
    </View>
  );
}
 
const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between" },
  text: { fontSize: 15, color: theme.colors.text },
  total: { fontSize: 19, fontWeight: "800", color: theme.colors.primary },
});
