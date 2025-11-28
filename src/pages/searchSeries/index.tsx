import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

import BackgroundGradient from "@/components/linearGradient";
import ModalGenres from "@/components/modalGenres";
import Poster from "@/components/poster";
import StyledButtonIcon from "@/components/styledButtonIcon";
import { StyledFlatList } from "@/components/StyledFlatList";
import StyledInput from "@/components/StyledInput";
import useConstants from "@/hooks/useConstants";
import { styles } from "./styles";
import useSearchFilms from "./useSearchFilms";

export function SearchSeries() {
  const {
    handleGetData,
    series,
    navigateFilmDetails,
    serieName,
    setSerieName,
    handleGetGenres,
    genres,
    genreSelected,
    visibleModalGenre,
    setVisibleModalGenre,
    selectGenre,
    seriesByGenre,
    handleFilterSeriesByGenre,
    loading,
  } = useSearchFilms();
  const { colors, dimens } = useConstants();

  useEffect(() => {
    handleGetData(true);
    handleGetGenres();
  }, [serieName]);

  useEffect(() => {
    handleFilterSeriesByGenre();
  }, [series, genreSelected]);

  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <StyledInput
            type="flex"
            placeholder="Nome da serie"
            value={serieName}
            onChangeText={setSerieName}
          />
          <StyledButtonIcon
            iconName="filter"
            onPress={() => setVisibleModalGenre(true)}
          />
        </View>
        <StyledFlatList
          type="twoColumnsVertical"
          data={seriesByGenre.length > 0 ? seriesByGenre : series}
          onEndReached={() => handleGetData(false)}
          onEndReachedThreshold={0.05}
          renderItem={({ item }) => (
            <Poster
              title={item.name}
              urlPoster={item.poster_path}
              type="columnVertical"
              onPress={() =>
                navigateFilmDetails({
                  idSerie: String(item.id),
                })
              }
            />
          )}
          keyExtractor={(_, index) => String(index)}
          ListFooterComponent={
            loading ? (
              <ActivityIndicator
                size={dimens.iconSizeLarge}
                color={colors.textColor}
              />
            ) : null
          }
        />
        <ModalGenres
          transparent
          visible={visibleModalGenre}
          onRequestClose={() => setVisibleModalGenre(false)}
          genres={genres}
          genreSelected={genreSelected}
          setGenre={selectGenre}
        />
      </View>
    </BackgroundGradient>
  );
}
