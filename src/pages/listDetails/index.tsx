import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

import BackgroundGradient from "@/components/linearGradient";
import { ModalConfirm } from "@/components/modalConfirm";
import Poster from "@/components/poster";
import { StyledFlatList } from "@/components/StyledFlatList";
import useConstants from "@/hooks/useConstants";
import { useLocalSearchParams } from "expo-router";
import { styles } from "./styles";
import { ListDetailsPageParams } from "./types";
import useListDetails from "./useListDetails";

export function ListDetails() {
  const params = useLocalSearchParams<ListDetailsPageParams>();
  const { colors, dimens } = useConstants();
  const {
    handleGetData,
    titles,
    loading,
    handleNavigateDetailsTitle,
    handleDeleteTitle,
    titleSelected,
    handleSelecTitle,
    setVisibleModalDeleteTitle,
    visibleModalDeleteTitle,
  } = useListDetails();

  useEffect(() => {
    handleGetData(params);
  }, []);

  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <StyledFlatList
          type="twoColumnsVertical"
          data={titles}
          renderItem={({ item }) => (
            <Poster
              title={item.nmTitle}
              urlPoster={item.poster_path}
              type="columnVertical"
              onPress={() => handleNavigateDetailsTitle(item)}
              onLongPress={() => handleSelecTitle(item)}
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
        <ModalConfirm
          title={`Remover ${titleSelected?.nmTitle}?`}
          transparent
          visible={visibleModalDeleteTitle}
          onRequestClose={() => setVisibleModalDeleteTitle(false)}
          onConfirm={handleDeleteTitle}
        />
      </View>
    </BackgroundGradient>
  );
}
