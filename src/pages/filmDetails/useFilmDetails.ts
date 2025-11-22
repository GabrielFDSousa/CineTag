import { IFilmDetails } from "@/services/api/films/typesResponseFilms";
import useApiFilms from "@/services/api/films/useApiFilms";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { FilmDetailsPageParams } from "./types";

export default function useFilmDetails() {
  const { getFilmDetails } = useApiFilms();
  const [filmDetails, setFilmDetails] = useState<IFilmDetails | null>(null);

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

  return {
    handleGetData,
    filmDetails,
  };
}
