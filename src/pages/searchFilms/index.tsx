import React, { useEffect } from "react";
import { ActivityIndicator, FlatList, View } from "react-native";

import BackgroundGradient from "@/components/linearGradient";
import ModalGenres from "@/components/modalGenres";
import Poster from "@/components/poster";
import StyledButtonIcon from "@/components/styledButtonIcon";
import StyledInput from "@/components/StyledInput";
import useConstants from "@/hooks/useConstants";
import { styles } from "./styles";
import useSearchFilms from "./useSearchFilms";

export function SearchFilms() {
  const {
    handleGetData,
    films,
    navigateFilmDetails,
    filmName,
    setFilmName,
    handleGetGenres,
    genres,
    genreSelected,
    visibleModalGenre,
    setVisibleModalGenre,
    selectGenre,
    filmsByGenre,
    handleFilterFilmsByGenre,
    loading,
  } = useSearchFilms();
  const { colors, dimens } = useConstants();

  useEffect(() => {
    handleGetData(true);
    handleGetGenres();
  }, [filmName]);

  useEffect(() => {
    handleFilterFilmsByGenre();
  }, [films, genreSelected]);

  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <StyledInput
            placeholder="Nome do filme"
            value={filmName}
            onChangeText={setFilmName}
          />
          <StyledButtonIcon
            iconName="filter"
            onPress={() => setVisibleModalGenre(true)}
          />
        </View>
        <FlatList
          data={filmsByGenre.length > 0 ? filmsByGenre : films}
          contentContainerStyle={styles.contentContainerList}
          numColumns={2}
          columnWrapperStyle={styles.containerColumnList}
          onEndReached={() => handleGetData(false)}
          onEndReachedThreshold={0.05}
          renderItem={({ item }) => (
            <Poster
              title={item.title}
              urlPoster={item.poster_path}
              type="columnVertical"
              onPress={() =>
                navigateFilmDetails({
                  idFilm: String(item.id),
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
