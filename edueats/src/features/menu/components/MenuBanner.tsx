import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { theme } from "@/constants/theme";
import { useCountdown } from "@/hooks/useCountdown";

type MenuBannerProps = {
  title: string;
  subtitle?: string;
};
 
export function MenuBanner({ title, subtitle = "" }: MenuBannerProps) {
  const { text, isOver } = useCountdown(15 * 60);

  return (
    <ImageBackground
      source={require("@/assets/images/banner.png")}
      style={styles.banner}
      imageStyle={styles.image}
    >
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        {subtitle !== "" && <Text style={styles.subtitle}>{subtitle}</Text>}
        <Text style={styles.timer}>
          {isOver ? "Bếp đã đóng đơn trưa" : `Nhận đơn trưa: ${text}`}
        </Text>
      </View>
    </ImageBackground>
  );
}
 
const styles = StyleSheet.create({
  banner: { height: 150, justifyContent: "center" },
  image: { borderRadius: theme.radius.md },
  texts: { width: "48%", paddingLeft: theme.spacing.lg, gap: theme.spacing.xs },
  title: { fontSize: 22, fontWeight: "800", color: "#FFFFFF" },
  timer: { fontSize: 13, fontWeight: "700", color: "#FFFFFF" },
  subtitle: { fontSize: 13, color: "#FFFFFF" },
});
