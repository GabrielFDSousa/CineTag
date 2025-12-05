import { IFilmDetails } from "@/services/api/films/typesResponseFilms";
import useApiFilms from "@/services/api/films/useApiFilms";
import useTitlesDatabase from "@/services/dataBase/titles/useTitles";
import { TypeTitle } from "@/services/dataBase/types";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { FilmDetailsPageParams } from "./types";

export default function useFilmDetails() {
  const { getFilmDetails } = useApiFilms();
  const { addTitle, existsTitleInList } = useTitlesDatabase();
  const [filmDetails, setFilmDetails] = useState<IFilmDetails | null>(null);
  const [visibleModalLists, setVisibleModalLists] = useState<boolean>(false);
  const [cdListSelected, setCdListSelected] = useState<number>(0);

  const handleGetData = (params: FilmDetailsPageParams) => {
    if (!params || isNaN(Number(params.idFilm))) {
      Alert.alert("Alerta!", "Falha no recebimento de parametros");
      return router.dismissAll();
    }
    getDataDetails(Number(params.idFilm));
  };

  const getDataDetails = async (idFilm: number) => {
    try {
      const data = await getFilmDetails(idFilm);
      setFilmDetails(data);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro!", "Falha ao buscar detalhes");
    }
  };

  const handleSaveFilm = async () => {
    if (!filmDetails)
      return Alert.alert("Alerta", "Informação do titulo não encontradas");
    if (cdListSelected === 0)
      return Alert.alert("Alerta", "Selecione uma lista");

    try {
      const alreadyExists = await existsTitleInList({
        id: filmDetails.id,
        cdList: cdListSelected,
        type: TypeTitle.film,
      });
      if (alreadyExists)
        return Alert.alert("Alerta", "Titulo existente na lista");

      await addTitle({
        cdList: cdListSelected,
        id: filmDetails.id,
        nmTitle: filmDetails.title,
        poster_path: filmDetails.poster_path,
        type: TypeTitle.film,
      });
      Alert.alert("Sucesso", "Salvo na lista");
      setVisibleModalLists(false);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao titulo");
    }
  };

  return {
    handleGetData,
    filmDetails,
    visibleModalLists,
    setVisibleModalLists,
    setCdListSelected,
    cdListSelected,
    handleSaveFilm,
  };
}
