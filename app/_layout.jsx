import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";

import PermissionsProvider from "@/components/PermissionsProvider";

// Evita que el splash desaparezca antes de cargar assets
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("@/assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <PermissionsProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
          contentStyle: { backgroundColor: "#F9FAFB" },
        }}
      >
        <Stack.Screen name="loading/index" options={{ animation: "none" }} />

        <Stack.Screen
          name="permissions/index"
          options={{ animation: "fade_from_bottom" }}
        />

        <Stack.Screen
          name="map/index"
          options={{ animation: "fade_from_bottom" }}
        />
      </Stack>
    </PermissionsProvider>
  );
}
