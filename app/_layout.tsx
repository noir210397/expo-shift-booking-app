import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import "../global.css";

import AuthProvider, { useAuth } from "@/context/authcontext";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { ProviderType } from "@/types";
import { SafeAreaView } from "react-native-safe-area-context";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  return (
    <Providers>
      <RootLayoutNav />
    </Providers>
  );
}

function RootLayoutNav() {
  const { user } = useAuth();
  const isLoggedIn = user ? true : false;
  return (
    <SafeAreaView className="flex-1">
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={!isLoggedIn}>
          <Stack.Screen name="(auth)"></Stack.Screen>
        </Stack.Protected>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Screen name="(tabs)"></Stack.Screen>
        </Stack.Protected>
      </Stack>
    </SafeAreaView>
  );
}

function Providers({ children }: ProviderType) {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <StatusBar style="auto" />
      </ThemeProvider>
      {children}
    </AuthProvider>
  );
}
