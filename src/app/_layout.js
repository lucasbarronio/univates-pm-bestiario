import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#16211A" },
          headerTintColor: "#C8A24A",
          headerTitleStyle: {
            fontWeight: "700",
            fontSize: 20,
            color: "#E9E4D4",
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "#0E1712" },
        }}
      />
    </SafeAreaProvider>
  );
}
