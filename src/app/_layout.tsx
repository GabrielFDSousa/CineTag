import useConstants from "@/hooks/useConstants";
import {
  Montserrat_300Light,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_700Bold,
  useFonts,
} from "@expo-google-fonts/montserrat";
import { Octicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colors, dimens } = useConstants();
  const { bottom } = useSafeAreaInsets();
  const [loaded] = useFonts({
    Montserrat_300Light,
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_700Bold,
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.backgroundSecundary,
          borderTopWidth: 0,
          height: Platform.OS === "android" ? 72 + bottom : 80,
          paddingTop: dimens.spaceSmall,
        },
        tabBarInactiveTintColor: colors.inactiveTextColor,
        tabBarActiveTintColor: colors.primaryColor,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarIcon: ({ size, color }) => (
            <Octicons name="home-fill" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
