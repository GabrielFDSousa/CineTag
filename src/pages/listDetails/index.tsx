import React, { useEffect } from "react";
import { View } from "react-native";

import BackgroundGradient from "@/components/linearGradient";
import { useLocalSearchParams } from "expo-router";
import { styles } from "./styles";
import { ListDetailsPageParams } from "./types";
import useListDetails from "./useListDetails";

export function ListDetails() {
  const params = useLocalSearchParams<ListDetailsPageParams>();
  const { handleGetData } = useListDetails();

  useEffect(() => {
    handleGetData(params);
  }, []);

  return (
    <BackgroundGradient>
      <View style={styles.container}></View>
    </BackgroundGradient>
  );
}
