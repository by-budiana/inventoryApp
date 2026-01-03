import { Stack } from "expo-router";
import { ThemeProvider, DefaultTheme } from "@react-navigation/native";

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      {/* SANGAT PENTING: Jangan masukkan (screens) ke dalam Stack.Screen 
        jika ingin menggunakan layout kustom di dalamnya. 
      */}
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(screens)" />
      </Stack>
    </ThemeProvider>
  );
}
