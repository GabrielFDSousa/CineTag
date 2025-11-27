import { IGenre } from "@/services/api/genres/typesResponseGenres";
import useApiGenres from "@/services/api/genres/useApiGenres";
import { ISerie } from "@/services/api/series/typesResponseSeries";
import useApiSeries from "@/services/api/series/useApiSeries";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { SerieDetailsPageParams } from "../serieDetails/types";

export default function useSearchFilms() {
  const { getSeriesByName } = useApiSeries();
  const { getSeriesGenres } = useApiGenres();
  const [series, setSeries] = useState<ISerie[]>([]);
  const [seriesByGenre, setSeriesByGenre] = useState<ISerie[]>([]);
  const [serieName, setSerieName] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageTotalNumber, setTotalPageNumber] = useState(2);

  const [genres, setGenres] = useState<IGenre[]>([]);
  const [genreSelected, setGenreSelected] = useState<IGenre | null>(null);

  const [loading, setLoading] = useState(false);
  const [visibleModalGenre, setVisibleModalGenre] = useState(false);

  const handleGetData = async (refresh: boolean = false) => {
    if (loading) return;
    if (!refresh && pageNumber >= pageTotalNumber) return;
    setLoading(true);
    if (refresh) setPageNumber(1);

    try {
      const series = await getSeriesByName({
        serieName: serieName ? serieName : "a",
        pageNumber: refresh ? 1 : pageNumber + 1,
      });
      setTotalPageNumber(series.total_pages);
      if (refresh) {
        setSeries(series.results);
      } else {
        setSeries((prev) => [...prev, ...series.results]);
        setPageNumber((prev) => prev + 1);
      }
    } catch {
      Alert.alert("Erro", "Falha ao buscar series");
    } finally {
      setLoading(false);
    }
  };

  const handleGetGenres = async () => {
    if (genres.length > 0) return;
    try {
      const { genres } = await getSeriesGenres();
      setGenres(genres);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar generos");
    }
  };

  const navigateFilmDetails = (params: SerieDetailsPageParams) => {
    router.push({
      pathname: "/serieDetails",
      params,
    });
  };

  const selectGenre = (genre: IGenre | null) => {
    setGenreSelected(genre);
    setVisibleModalGenre(false);
  };

  const handleFilterSeriesByGenre = () => {
    if (!genreSelected) {
      setSeriesByGenre([]);
    } else {
      setSeriesByGenre(filterSeriesByGenre());
    }
  };

  const filterSeriesByGenre = () => {
    try {
      return series.filter((serie) =>
        serie.genre_ids.some((genre) => genre === genreSelected?.id)
      );
    } catch {
      Alert.alert("Erro", "Falha ao filtrar series");
      return [];
    }
  };

  return {
    handleGetData,
    series,
    loading,
    navigateFilmDetails,
    serieName,
    setSerieName,
    handleGetGenres,
    genres,
    genreSelected,
    setGenreSelected,
    visibleModalGenre,
    setVisibleModalGenre,
    selectGenre,
    handleFilterSeriesByGenre,
    seriesByGenre,
  };
}
