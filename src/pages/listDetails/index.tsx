import React, { useEffect } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

import BackgroundGradient from "@/components/linearGradient";
import { ModalConfirm } from "@/components/modalConfirm";
import Poster from "@/components/poster";
import StyledButtonIcon from "@/components/styledButtonIcon";
import { StyledFlatList } from "@/components/StyledFlatList";
import useConstants from "@/hooks/useConstants";
import { TypeTitle } from "@/services/dataBase/types";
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
    typeTitleSelected,
    handleSelectTypeTitle,
  } = useListDetails();

  useEffect(() => {
    handleGetData(params);
  }, [typeTitleSelected]);

  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <Text style={styles.title}>{params.nmList}</Text>
        <View style={styles.searchContainer}>
          <TouchableOpacity
            style={
              typeTitleSelected === TypeTitle.film
                ? styles.buttonTypeTitleSelected
                : styles.buttonTypeTitle
            }
            onPress={() => handleSelectTypeTitle(TypeTitle.film)}
          >
            <Text style={styles.textButton}>Filmes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={
              typeTitleSelected === TypeTitle.serie
                ? styles.buttonTypeTitleSelected
                : styles.buttonTypeTitle
            }
            onPress={() => handleSelectTypeTitle(TypeTitle.serie)}
          >
            <Text style={styles.textButton}>Series</Text>
          </TouchableOpacity>
          <StyledButtonIcon
            iconName="x"
            onPress={() => handleSelectTypeTitle(null)}
          />
        </View>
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
