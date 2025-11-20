import { HorizontalListFilms } from "@/components/HorizontalListFilms";
import BackgroundGradient from "@/components/linearGradient";
import { ScrollHorizontal } from "@/components/scrollHorizontal";
import StyledButton from "@/components/styledButton";
import ViewFilm from "@/components/ViewFilm";
import { useAuthContext } from "@/context/Auth/authContext";
import useConstants from "@/hooks/useConstants";
import React, { useEffect } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./styles";
import useHome from "./useHome";

export function Home() {
  const { user } = useAuthContext();
  const { top } = useSafeAreaInsets();
  const { dimens, colors } = useConstants();
  const {
    handleGetData,
    popularFilms,
    getMorePopularFilms,
    ratedFilms,
    getMoreRatedFilms,
    nowPlayingFilms,
    getMoreNowPlayingFilms,
  } = useHome();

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
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentScroll}
        >
          <ScrollHorizontal>
            <StyledButton type="horizontalCard" title="Buscar filmes" />
            <StyledButton type="horizontalCard" title="Assistir depois" />
            <StyledButton type="horizontalCard" title="Favoritos" />
          </ScrollHorizontal>
          <Text style={styles.label}>filmes opulares</Text>
          {popularFilms.length > 0 ? (
            <HorizontalListFilms
              data={popularFilms}
              onEndReached={getMorePopularFilms}
              onEndReachedThreshold={0.1}
              renderItem={({ item }) => (
                <ViewFilm type="ListHorizontal" film={item} />
              )}
              keyExtractor={(_, index) => String(index)}
            />
          ) : (
            <View style={styles.viewLoadFilms}>
              <ActivityIndicator
                size={dimens.iconSizeLarge}
                color={colors.textColor}
              />
            </View>
          )}
          <Text style={styles.label}>Filmes com melhores avaliações</Text>
          {ratedFilms.length > 0 ? (
            <HorizontalListFilms
              data={ratedFilms}
              onEndReached={getMoreRatedFilms}
              onEndReachedThreshold={0.1}
              renderItem={({ item }) => (
                <ViewFilm type="ListHorizontal" film={item} />
              )}
              keyExtractor={(_, index) => String(index)}
            />
          ) : (
            <View style={styles.viewLoadFilms}>
              <ActivityIndicator
                size={dimens.iconSizeLarge}
                color={colors.textColor}
              />
            </View>
          )}
          <Text style={styles.label}>Em cartaz</Text>
          {nowPlayingFilms.length > 0 ? (
            <HorizontalListFilms
              data={nowPlayingFilms}
              onEndReached={getMoreNowPlayingFilms}
              onEndReachedThreshold={0.1}
              renderItem={({ item }) => (
                <ViewFilm type="ListHorizontal" film={item} />
              )}
              keyExtractor={(_, index) => String(index)}
            />
          ) : (
            <View style={styles.viewLoadFilms}>
              <ActivityIndicator
                size={dimens.iconSizeLarge}
                color={colors.textColor}
              />
            </View>
          )}
        </ScrollView>
      </View>
    </BackgroundGradient>
  );
}
