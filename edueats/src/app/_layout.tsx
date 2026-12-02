import { Stack } from "expo-router";
import { theme } from "@/constants/theme";
import { CartProvider } from "@/features/cart/CartContext";
import { MenuProvider } from "@/features/menu/MenuContext";
 
export default function RootLayout() {
  return (
    <MenuProvider>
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
          <Stack.Screen name="dish" options={{ title: "Chi tiết món" }} />
          <Stack.Screen name="cart" options={{ title: "Giỏ hàng" }} />
        </Stack>
      </CartProvider>
    </MenuProvider>
  );
}
