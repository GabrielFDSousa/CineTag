import React from "react";
import { FlatList, FlatListProps } from "react-native";
import { styles } from "./styles";

export function StyledHorizontalFlatList(props: FlatListProps<any>) {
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
