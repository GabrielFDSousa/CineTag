import { ISerieDetails } from "@/services/api/series/typesResponseSeries";
import useApiSeries from "@/services/api/series/useApiSeries";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { SerieDetailsPageParams } from "./types";

export default function useFilmDetails() {
  const { getSerieDetails } = useApiSeries();
  const [serieDetails, setSerieDetails] = useState<ISerieDetails | null>(null);

  const handleGetData = (params: SerieDetailsPageParams) => {
    if (!params || isNaN(Number(params.idSerie))) {
      Alert.alert("Alerta!", "Falha no recebimento de parametros");
      return router.dismissAll();
    }
    getDataDetails(Number(params.idSerie));
  };

  const getDataDetails = async (idSerie: number) => {
    try {
      const data = await getSerieDetails(idSerie);
      setSerieDetails(data);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro!", "Falha ao buscar detalhes");
    }
  };

  return {
    handleGetData,
    serieDetails,
  };
}
