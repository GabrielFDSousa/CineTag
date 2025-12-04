import { ITitleDatabase } from "@/services/dataBase/titles/types";
import useTitlesDatabase from "@/services/dataBase/titles/useTitles";
import { TypeTitle } from "@/services/dataBase/types";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { FilmDetailsPageParams } from "../filmDetails/types";
import { SerieDetailsPageParams } from "../serieDetails/types";
import { ListDetailsPageParams } from "./types";

export default function useListDetails() {
  const { getTitlesByListAndType } = useTitlesDatabase();
  const [titles, setTitles] = useState<ITitleDatabase[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleGetData = async (params: ListDetailsPageParams) => {
    setLoading(true);
    try {
      const titles = await getTitlesByListAndType({
        cdList: Number(params.cdList),
        type: null,
      });
      setTitles(titles);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar titulos");
    }
    setLoading(false);
  };

  const handleNavigateDetailsTitle = (title: ITitleDatabase) => {
    if (title.type === TypeTitle.film) {
      navigateFilmDetails({
        idFilm: String(title.id),
      });
    }
    if (title.type === TypeTitle.serie) {
      navigateSerieDetails({
        idSerie: String(title.id),
      });
    }
  };

  const navigateFilmDetails = (params: FilmDetailsPageParams) => {
    router.push({
      pathname: "/filmDetails",
      params,
    });
  };

  const navigateSerieDetails = (params: SerieDetailsPageParams) => {
    router.push({
      pathname: "/serieDetails",
      params,
    });
  };

  return {
    handleGetData,
    titles,
    loading,
    handleNavigateDetailsTitle,
  };
}
