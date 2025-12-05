import BackgroundGradient from "@/components/linearGradient";
import { ModalLists } from "@/components/ModalLists";
import StyledButton from "@/components/styledButton";
import { formatDate, formatRuntime } from "@/helpers/format";
import useConstants from "@/hooks/useConstants";
import useApiImage from "@/services/api/images/useApiImages";
import { FontAwesome5 } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import { styles } from "./styles";
import { FilmDetailsPageParams } from "./types";
import useFilmDetails from "./useFilmDetails";

export function FilmDetails() {
  const { colors, dimens } = useConstants();
  const { assembleUrlImageW500 } = useApiImage();
  const pageParams = useLocalSearchParams<FilmDetailsPageParams>();
  const {
    handleGetData,
    filmDetails,
    setVisibleModalLists,
    visibleModalLists,
    cdListSelected,
    setCdListSelected,
    handleSaveFilm,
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
              uri: assembleUrlImageW500(filmDetails?.backdrop_path || ""),
            }}
          />
          <View style={styles.containerInfos}>
            <Text style={styles.title}>{filmDetails?.title}</Text>
            {filmDetails?.tagline && (
              <Text style={styles.subTitle}>{filmDetails?.tagline}</Text>
            )}
            <Text style={styles.label}>Resumo</Text>
            <Text style={styles.description}>{filmDetails?.overview}</Text>
            <View style={styles.containerRow}>
              <FontAwesome5
                name="calendar-alt"
                color={colors.inactiveTextColor}
                size={dimens.iconSize}
              />
              <Text style={styles.subTitle}>
                {formatDate(filmDetails?.release_date || "")}
              </Text>
            </View>
            <View style={styles.containerRow}>
              <FontAwesome5
                name="clock"
                color={colors.inactiveTextColor}
                size={dimens.iconSize}
              />
              <Text style={styles.subTitle}>
                {formatRuntime(filmDetails?.runtime || 0)}
              </Text>
            </View>
            <View style={styles.containerRow}>
              <FontAwesome5
                name="star"
                color={colors.inactiveTextColor}
                size={dimens.iconSize}
              />
              <Text style={styles.subTitle}>{filmDetails?.vote_average}</Text>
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
          handleSaveTitle={handleSaveFilm}
        />
      </View>
    </BackgroundGradient>
  );
}
