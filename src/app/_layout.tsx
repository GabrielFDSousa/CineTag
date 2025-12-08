import useConstants from "@/hooks/useConstants";
import { initDatabase } from "@/services/dataBase/initDatabase";
import {
  Montserrat_300Light,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_700Bold,
  useFonts,
} from "@expo-google-fonts/montserrat";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { SQLiteProvider } from "expo-sqlite";
import { useEffect } from "react";
import { Image, StatusBar } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colors, dimens, fonts } = useConstants();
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
    <SQLiteProvider databaseName="avaliurApp.db" onInit={initDatabase}>
      <Stack
        screenOptions={{
          headerTintColor: colors.textColor,
          headerTitleStyle: {
            fontSize: dimens.fontSizeTitle,
            fontFamily: fonts.bold,
          },
          headerStyle: {
            backgroundColor: colors.backgroundSecundary,
          },
          headerTitleAlign: "center",
          headerBackButtonDisplayMode: "minimal",
          headerTitle: () => (
            <Image
              source={require("@/assets/images/logo-dark.png")}
              style={{
                resizeMode: "contain",
                height: 46,
                width: 200,
              }}
            />
          ),
        }}
      >
        <StatusBar
          barStyle={"default"}
          backgroundColor={colors.backgroundSecundary}
        />
        <Stack.Screen
          name="(tabs)"
          options={{
            title: "CineTag",
          }}
        />
        <Stack.Screen
          name="filmDetails"
          options={{
            title: "Detalhes",
          }}
        />
        <Stack.Screen
          name="serieDetails"
          options={{
            title: "Detalhes",
          }}
        />
        <Stack.Screen
          name="listDetails"
          options={{
            title: "Lista",
          }}
        />
      </Stack>
    </SQLiteProvider>
  );
}
