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
  const { getTitlesByListAndType, deleteTitle } = useTitlesDatabase();
  const [titles, setTitles] = useState<ITitleDatabase[]>([]);
  const [titleSelected, setTitleSelected] = useState<ITitleDatabase | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [typeTitleSelected, setTypeTitleSelected] = useState<TypeTitle | null>(
    null
  );

  const [visibleModalDeleteTitle, setVisibleModalDeleteTitle] =
    useState<boolean>(false);

  const handleGetData = async (params: ListDetailsPageParams) => {
    setLoading(true);
    try {
      const titles = await getTitlesByListAndType({
        cdList: Number(params.cdList),
        type: typeTitleSelected,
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

  const handleSelecTitle = (title: ITitleDatabase) => {
    setTitleSelected(title);
    setVisibleModalDeleteTitle(true);
  };

  const handleDeleteTitle = async () => {
    if (!titleSelected)
      return Alert.alert("Alerta", "Não foi possivel selecionar a lista");
    try {
      await deleteTitle(titleSelected.cdTitle);
      removeTitleOfList(titleSelected);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao deletar lista");
    } finally {
      setVisibleModalDeleteTitle(false);
    }
  };

  const removeTitleOfList = (title: ITitleDatabase) => {
    try {
      setTitles(titles.filter((item) => item.cdTitle !== title.cdTitle));
    } catch {
      Alert.alert("Erro", "Falha ao atualizar lista");
    }
  };

  const handleSelectTypeTitle = (type: TypeTitle | null) => {
    if (!type) return setTypeTitleSelected(null);
    setTypeTitleSelected(type !== typeTitleSelected ? type : null);
  };

  return {
    handleGetData,
    titles,
    loading,
    handleNavigateDetailsTitle,
    handleSelecTitle,
    handleDeleteTitle,
    titleSelected,
    visibleModalDeleteTitle,
    setVisibleModalDeleteTitle,
    typeTitleSelected,
    handleSelectTypeTitle,
  };
}
