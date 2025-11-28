import BackgroundGradient from "@/components/linearGradient";
import Poster from "@/components/poster";
import { ScrollHorizontal } from "@/components/scrollHorizontal";
import StyledButton from "@/components/styledButton";
import { StyledFlatList } from "@/components/StyledFlatList";
import useConstants from "@/hooks/useConstants";
import React, { useEffect } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { styles } from "./styles";
import useHome from "./useHome";

export function Home() {
  const { dimens, colors } = useConstants();
  const {
    handleGetData,
    popularFilms,
    getMorePopularFilms,
    ratedFilms,
    getMoreRatedFilms,
    nowPlayingFilms,
    getMoreNowPlayingFilms,
    popularSeries,
    getMorePopularSeries,
    ratedSeries,
    getMoreRatedSeries,
    navigateFilmDetails,
    navigateSerieDetails,
  } = useHome();

  useEffect(() => {
    handleGetData();
  }, []);
  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentScroll}
        >
          <ScrollHorizontal>
            <StyledButton type="horizontalCard" title="Buscar filmes" />
            <StyledButton type="horizontalCard" title="Assistir depois" />
            <StyledButton type="horizontalCard" title="Favoritos" />
          </ScrollHorizontal>
          <Text style={styles.label}>filmes populares</Text>
          {popularFilms.length > 0 ? (
            <StyledFlatList
              type="listHorizontal"
              data={popularFilms}
              onEndReached={getMorePopularFilms}
              onEndReachedThreshold={0.1}
              renderItem={({ item }) => (
                <Poster
                  type="ListHorizontal"
                  title={item.title}
                  urlPoster={item.poster_path}
                  onPress={() =>
                    navigateFilmDetails({
                      idFilm: String(item.id),
                    })
                  }
                />
              )}
              keyExtractor={(_, index) => String(index)}
            />
          ) : (
            <View style={styles.viewLoadPosters}>
              <ActivityIndicator
                size={dimens.iconSizeLarge}
                color={colors.textColor}
              />
            </View>
          )}
          <Text style={styles.label}>Filmes com melhores avaliações</Text>
          {ratedFilms.length > 0 ? (
            <StyledFlatList
              type="listHorizontal"
              data={ratedFilms}
              onEndReached={getMoreRatedFilms}
              onEndReachedThreshold={0.1}
              renderItem={({ item }) => (
                <Poster
                  type="ListHorizontal"
                  title={item.title}
                  urlPoster={item.poster_path}
                  onPress={() =>
                    navigateFilmDetails({
                      idFilm: String(item.id),
                    })
                  }
                />
              )}
              keyExtractor={(_, index) => String(index)}
            />
          ) : (
            <View style={styles.viewLoadPosters}>
              <ActivityIndicator
                size={dimens.iconSizeLarge}
                color={colors.textColor}
              />
            </View>
          )}
          <Text style={styles.label}>Filmes em cartaz</Text>
          {nowPlayingFilms.length > 0 ? (
            <StyledFlatList
              type="listHorizontal"
              data={nowPlayingFilms}
              onEndReached={getMoreNowPlayingFilms}
              onEndReachedThreshold={0.1}
              renderItem={({ item }) => (
                <Poster
                  type="ListHorizontal"
                  title={item.title}
                  urlPoster={item.poster_path}
                  onPress={() =>
                    navigateFilmDetails({
                      idFilm: String(item.id),
                    })
                  }
                />
              )}
              keyExtractor={(_, index) => String(index)}
            />
          ) : (
            <View style={styles.viewLoadPosters}>
              <ActivityIndicator
                size={dimens.iconSizeLarge}
                color={colors.textColor}
              />
            </View>
          )}

          <Text style={styles.label}>Series populares</Text>
          {popularSeries.length > 0 ? (
            <StyledFlatList
              type="listHorizontal"
              data={popularSeries}
              onEndReached={getMorePopularSeries}
              onEndReachedThreshold={0.1}
              renderItem={({ item }) => (
                <Poster
                  type="ListHorizontal"
                  title={item.name}
                  urlPoster={item.poster_path}
                  onPress={() =>
                    navigateSerieDetails({
                      idSerie: String(item.id),
                    })
                  }
                />
              )}
              keyExtractor={(_, index) => String(index)}
            />
          ) : (
            <View style={styles.viewLoadPosters}>
              <ActivityIndicator
                size={dimens.iconSizeLarge}
                color={colors.textColor}
              />
            </View>
          )}

          <Text style={styles.label}>Series com melhores avaliações</Text>
          {ratedSeries.length > 0 ? (
            <StyledFlatList
              type="listHorizontal"
              data={ratedSeries}
              onEndReached={getMoreRatedSeries}
              onEndReachedThreshold={0.1}
              renderItem={({ item }) => (
                <Poster
                  type="ListHorizontal"
                  title={item.name}
                  urlPoster={item.poster_path}
                  onPress={() =>
                    navigateSerieDetails({
                      idSerie: String(item.id),
                    })
                  }
                />
              )}
              keyExtractor={(_, index) => String(index)}
            />
          ) : (
            <View style={styles.viewLoadPosters}>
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
