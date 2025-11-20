import BackgroundGradient from "@/components/linearGradient";
import { ScrollHorizontal } from "@/components/scrollHorizontal";
import StyledButton from "@/components/styledButton";
import { StyledHorizontalFlatList } from "@/components/StyledFlatList";
import ViewFilm from "@/components/ViewFilm";
import { useAuthContext } from "@/context/Auth/authContext";
import useConstants from "@/hooks/useConstants";
import useApiImage from "@/services/api/images/useApiImages";
import React, { useEffect } from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./styles";
import useHome from "./useHome";

export function Home() {
  const { user } = useAuthContext();
  const { top } = useSafeAreaInsets();
  const { dimens } = useConstants();
  const { handleGetData, popularFilms } = useHome();
  const { assembleUrlImageW200 } = useApiImage();

  useEffect(() => {
    handleGetData();
  }, []);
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
        <Text style={styles.label}>Populares</Text>
        <StyledHorizontalFlatList
          data={popularFilms}
          renderItem={({ item }) => (
            <ViewFilm type="ListHorizontal" film={item} />
          )}
        />
      </View>
    </BackgroundGradient>
  );
}
