import { ISerieDetails } from "@/services/api/series/typesResponseSeries";
import useApiSeries from "@/services/api/series/useApiSeries";
import { IVideo } from "@/services/api/videos/typesResponseVideos";
import useApiVideos from "@/services/api/videos/useApiVideos";
import useTitlesDatabase from "@/services/dataBase/titles/useTitles";
import { TypeTitle } from "@/services/dataBase/types";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { SerieDetailsPageParams } from "./types";

export default function useFilmDetails() {
  const { getSerieDetails } = useApiSeries();
  const { getVideos, filterByYoutubeVideos } = useApiVideos();
  const { addTitle, existsTitleInList } = useTitlesDatabase();
  const [serieDetails, setSerieDetails] = useState<ISerieDetails | null>(null);
  const [visibleModalLists, setVisibleModalLists] = useState<boolean>(false);
  const [cdListSelected, setCdListSelected] = useState<number>(0);
  const [trailers, setTrailers] = useState<string[] | null>(null);

  const handleGetData = (params: SerieDetailsPageParams) => {
    if (!params || isNaN(Number(params.idSerie))) {
      Alert.alert("Alerta!", "Falha no recebimento de parametros");
      return router.dismissAll();
    }
    getDataDetails(Number(params.idSerie));
  };

  const getDataDetails = async (idSerie: number) => {
    // try {
    //   const data = await getSerieDetails(idSerie);
    //   setSerieDetails(data);
    // } catch (error) {
    //   console.log(error);
    //   Alert.alert("Erro!", "Falha ao buscar detalhes");
    // }
    Promise.all([
      getSerieDetails(idSerie),
      getVideos({ id: idSerie, typeTytle: TypeTitle.serie }),
    ])
      .then(([details, videos]) => {
        setSerieDetails(details);
        setVideos(videos);
      })
      .catch((error) => {
        console.log(error);
        Alert.alert("Erro!", "Falha ao buscar detalhes");
      });
  };

  const setVideos = (videos: IVideo) => {
    const youtubeVideos = filterByYoutubeVideos(videos.results);
    if (youtubeVideos.length > 0) {
      setTrailers(youtubeVideos.map((item) => item.key));
    }
  };

  const handleSaveSerie = async () => {
    if (!serieDetails)
      return Alert.alert("Alerta", "Informação do titulo não encontradas");
    if (cdListSelected === 0)
      return Alert.alert("Alerta", "Selecione uma lista");

    try {
      const alreadyExists = await existsTitleInList({
        id: serieDetails.id,
        cdList: cdListSelected,
        type: TypeTitle.serie,
      });
      if (alreadyExists)
        return Alert.alert("Alerta", "Titulo existente na lista");

      await addTitle({
        cdList: cdListSelected,
        id: serieDetails.id,
        nmTitle: serieDetails.name,
        poster_path: serieDetails.poster_path,
        type: TypeTitle.serie,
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
    serieDetails,
    visibleModalLists,
    setVisibleModalLists,
    cdListSelected,
    setCdListSelected,
    handleSaveSerie,
    trailers,
  };
}
