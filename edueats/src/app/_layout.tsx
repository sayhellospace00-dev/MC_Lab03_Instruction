import { Stack } from "expo-router";
 
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        title: "EduEats",
        headerTransparent: false, // header đục, không đè lên nội dung
        headerStyle: { backgroundColor: "#FFF7ED" },
      }}
    />
  );
}
