import { IFilm } from "@/services/api/films/typesResponseFilms";
import useApiFilms from "@/services/api/films/useApiFilms";
import { IGenre } from "@/services/api/genres/typesResponseGenres";
import useApiGenres from "@/services/api/genres/useApiGenres";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { FilmDetailsPageParams } from "../filmDetails/types";

export default function useSearchFilms() {
  const { getFilmsByName } = useApiFilms();
  const { getFilmsGenres } = useApiGenres();
  const [films, setFilms] = useState<IFilm[]>([]);

  const [genres, setGenres] = useState<IGenre[]>([]);

  const [loading, setLoading] = useState(false);
  const [filmName, setFilmName] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageTotalNumber, setTotalPageNumber] = useState(2);

  const handleGetData = async (refresh: boolean = false) => {
    if (loading || pageNumber >= pageTotalNumber) return;
    setLoading(true);
    if (refresh) setPageNumber(1);

    try {
      const films = await getFilmsByName({
        filmName: filmName ? filmName : "a",
        pageNumber: refresh ? 1 : pageNumber + 1,
      });
      setTotalPageNumber(films.total_pages);
      if (refresh) {
        setFilms(films.results);
      } else {
        setFilms((prev) => [...prev, ...films.results]);
        setPageNumber((prev) => prev + 1);
      }
    } catch {
      Alert.alert("Erro", "Falha ao buscar filmes");
    } finally {
      setLoading(false);
    }
  };

  const handleGetGenres = async () => {
    if (genres.length > 0) return;
    try {
      const { genres } = await getFilmsGenres();
      console.log(genres);
      setGenres(genres);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar generos");
    }
  };

  const navigateFilmDetails = (params: FilmDetailsPageParams) => {
    router.push({
      pathname: "/filmDetails",
      params,
    });
  };

  return {
    handleGetData,
    films,
    loading,
    navigateFilmDetails,
    filmName,
    setFilmName,
    handleGetGenres,
    genres,
  };
}
