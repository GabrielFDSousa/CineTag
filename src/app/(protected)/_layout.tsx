import useConstants from "@/hooks/useConstants";
import { Octicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProtectedLayout() {
  const { colors, dimens } = useConstants();
  const { bottom } = useSafeAreaInsets();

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
        name="home"
        options={{
          title: "Início",
          tabBarIcon: ({ size, color }) => (
            <Octicons name="home-fill" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "",
          tabBarIcon: ({ size, color }) => (
            <Octicons name="search" size={size} color={color} />
          ),
        }}
        listeners={{
          tabPress: (event) => {
            event.preventDefault();
            alert("buscar filme");
          },
        }}
      />
    </Tabs>
  );
}
