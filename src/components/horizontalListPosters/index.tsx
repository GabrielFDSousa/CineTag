import React from "react";
import { FlatList, FlatListProps } from "react-native";
import { styles } from "./styles";

export function HorizontalListPosters<T>(props: FlatListProps<T>) {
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
