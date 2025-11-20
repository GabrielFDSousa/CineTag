import { IFilm } from "@/services/api/films/typesResponseFilms";
import React from "react";
import { FlatList, FlatListProps } from "react-native";
import { styles } from "./styles";

export function HorizontalListFilms(props: FlatListProps<IFilm>) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.flatList}
      contentContainerStyle={styles.contentFlatList}
      {...props}
    />
  );
}
