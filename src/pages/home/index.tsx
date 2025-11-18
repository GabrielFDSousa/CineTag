import BackgroundGradient from "@/components/linearGradient";
import { ScrollHorizontal } from "@/components/scrollHorizontal";
import StyledButton from "@/components/styledButton";
import { useAuthContext } from "@/context/Auth/authContext";
import useConstants from "@/hooks/useConstants";
import React from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./styles";

export function Home() {
  const { user } = useAuthContext();
  const { top } = useSafeAreaInsets();
  const { dimens } = useConstants();
  return (
    <BackgroundGradient>
      <View style={[styles.container, { paddingTop: top + dimens.spaceSize }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Bem vindo(a)</Text>
          <Text style={styles.userName}>{user?.name}</Text>
        </View>
        <ScrollHorizontal>
          <StyledButton type="horizontalCard" title="Buscar filmes" />
          <StyledButton type="horizontalCard" title="Assistir depois" />
          <StyledButton type="horizontalCard" title="Favoritos" />
        </ScrollHorizontal>
      </View>
    </BackgroundGradient>
  );
}
