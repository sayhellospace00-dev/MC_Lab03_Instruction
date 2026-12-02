import { Stack } from "expo-router";
import { theme } from "@/constants/theme";
import { CartProvider } from "@/features/cart/CartContext";
 
export default function RootLayout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerTransparent: false,
          headerStyle: { backgroundColor: theme.colors.background },
          headerTintColor: theme.colors.primary,
          headerShadowVisible: false,
          headerBackTitle: "Menu",
        }}
      >
        <Stack.Screen name="index" options={{ title: "EduEats" }} />
        <Stack.Screen name="cart" options={{ title: "Giỏ hàng" }} />
      </Stack>
    </CartProvider>
  );
}
