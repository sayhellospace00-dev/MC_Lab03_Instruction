import { Stack } from "expo-router";
import { theme } from "@/constants/theme";
import { CartProvider } from "@/features/cart/CartContext";
import { MenuProvider } from "@/features/menu/MenuContext";
import { OrderProvider } from "@/features/order/OrderContext";
 
export default function RootLayout() {
  return (
    <OrderProvider>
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
            <Stack.Screen name="order" options={{ title: "Đơn hàng" }} />
          </Stack>
        </CartProvider>
      </MenuProvider>
    </OrderProvider>
  );
}
