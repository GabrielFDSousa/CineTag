import React from "react";
import { ScrollView, ScrollViewProps } from "react-native";
import { styles } from "./styles";

export function ScrollHorizontal(props: ScrollViewProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.contentScroll}
      {...props}
    />
  );
}
