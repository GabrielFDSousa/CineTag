import useConstants from "@/hooks/useConstants";
import { Ionicons, MaterialCommunityIcons, Octicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RootLayout() {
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
        name="index"
        options={{
          title: "Início",
          tabBarIcon: ({ size, color }) => (
            <Octicons name="home-fill" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="searchFilms"
        options={{
          title: "Filmes",
          tabBarIcon: ({ size, color }) => (
            <MaterialCommunityIcons
              name="movie-search"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="searchSeries"
        options={{
          title: "Series",
          tabBarIcon: ({ size, color }) => (
            <MaterialCommunityIcons
              name="youtube-tv"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="lists"
        options={{
          title: "Listas",
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="library" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
