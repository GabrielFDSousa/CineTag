import React, { useEffect } from "react";
import { FlatList, View } from "react-native";

import BackgroundGradient from "@/components/linearGradient";
import Poster from "@/components/poster";
import StyledButtonIcon from "@/components/styledButtonIcon";
import StyledInput from "@/components/StyledInput";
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
  } = useSearchFilms();
  useEffect(() => {
    handleGetData(true);
    handleGetGenres();
  }, [filmName]);
  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <StyledInput
            placeholder="Nome do filme"
            value={filmName}
            onChangeText={setFilmName}
          />
          <StyledButtonIcon iconName="filter" />
        </View>
        <FlatList
          data={films}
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
        />
      </View>
    </BackgroundGradient>
  );
}
