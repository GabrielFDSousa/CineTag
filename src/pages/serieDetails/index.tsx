import BackgroundGradient from "@/components/linearGradient";
import { ModalLists } from "@/components/ModalLists";
import StyledButton from "@/components/styledButton";
import { formatAmount, formatDate } from "@/helpers/format";
import useConstants from "@/hooks/useConstants";
import useApiImage from "@/services/api/images/useApiImages";
import { FontAwesome5 } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { styles } from "./styles";
import { SerieDetailsPageParams } from "./types";
import useFilmDetails from "./useSerieDetails";

export function SerieDetails() {
  const { colors, dimens } = useConstants();
  const { assembleUrlImageW500 } = useApiImage();
  const pageParams = useLocalSearchParams<SerieDetailsPageParams>();
  const {
    handleGetData,
    serieDetails,
    cdListSelected,
    setCdListSelected,
    setVisibleModalLists,
    visibleModalLists,
    handleSaveSerie,
    trailers,
  } = useFilmDetails();
  useEffect(() => {
    handleGetData(pageParams);
  }, []);

  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.contentContainerScroll}
          showsVerticalScrollIndicator={false}
        >
          <Image
            style={styles.banner}
            source={{
              uri: assembleUrlImageW500(serieDetails?.backdrop_path || ""),
            }}
          />
          <View style={styles.containerInfos}>
            <Text style={styles.title}>{serieDetails?.name}</Text>
            {serieDetails?.tagline && (
              <Text style={styles.subTitle}>{serieDetails?.tagline}</Text>
            )}
            <Text style={styles.label}>Resumo</Text>
            <Text style={styles.description}>{serieDetails?.overview}</Text>
            <View style={styles.containerRow}>
              <FontAwesome5
                name="calendar-alt"
                color={colors.inactiveTextColor}
                size={dimens.iconSize}
              />
              <Text style={styles.subTitle}>
                {formatDate(serieDetails?.first_air_date || "")}
              </Text>
            </View>
            <View style={styles.containerRow}>
              <FontAwesome5
                name="star"
                color={colors.inactiveTextColor}
                size={dimens.iconSize}
              />
              <Text style={styles.subTitle}>{serieDetails?.vote_average}</Text>
            </View>
            <View style={styles.containerRow}>
              <Text style={styles.subTitle}>
                {formatAmount(serieDetails?.seasons.length || 0)}
              </Text>
              <Text style={styles.subTitle}>Temporadas</Text>
            </View>
          </View>
          {trailers && (
            <View style={styles.containerYoutubePlayer}>
              <YoutubePlayer height={dimens.bannerHeight} playList={trailers} />
            </View>
          )}
        </ScrollView>
        <StyledButton
          title="Salvar"
          onPress={() => {
            setVisibleModalLists(true);
          }}
        />
        <ModalLists
          transparent
          visible={visibleModalLists}
          onRequestClose={() => {
            setVisibleModalLists(false);
          }}
          cdListSelected={cdListSelected}
          setCdList={setCdListSelected}
          handleSaveTitle={handleSaveSerie}
        />
      </View>
    </BackgroundGradient>
  );
}
