import React from "react";
import { FlatList, FlatListProps } from "react-native";
import { styles } from "./styles";
import { IStyledFlatListProps } from "./types";

export function StyledFlatList<T>(
  props: FlatListProps<T> & IStyledFlatListProps
) {
  if (props.type === "listHorizontal")
    return (
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.listHorizontal}
        contentContainerStyle={styles.contentListHorizontal}
        {...props}
      />
    );

  return (
    <FlatList
      contentContainerStyle={styles.contentContainerList}
      numColumns={2}
      columnWrapperStyle={styles.containerColumnList}
      {...props}
    />
  );
}
