import { IFilm, IPageFilms } from "@/services/api/films/typesResponseFilms";
import useApiFilms from "@/services/api/films/useApiFilms";
import { IPageSeries, ISerie } from "@/services/api/series/typesResponseSeries";
import useApiSeries from "@/services/api/series/useApiSeries";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";
import { FilmDetailsPageParams } from "../filmDetails/types";
import { SerieDetailsPageParams } from "../serieDetails/types";

export default function useHome() {
  const { getPopularFilms, getRatedFilms, getNowPlayingFilms } = useApiFilms();
  const [popularFilms, setPopularFilms] = useState<IFilm[]>([]);
  const [ratedFilms, setRatedFilms] = useState<IFilm[]>([]);
  const [nowPlayingFilms, setNowPlayingFilms] = useState<IFilm[]>([]);
  const [popularFilmsPage, setPopularFilmsPage] = useState(1);
  const [ratedFilmsPage, setRatedFilmsPage] = useState(1);
  const [nowPlayingFilmsPage, setNowPlayingFilmsPage] = useState(1);
  const [popularFilmsTotalPage, setPopularFilmsTotalPage] = useState(1);
  const [ratedFilmsTotalPage, setRatedFilmsTotalPage] = useState(1);
  const [nowPlayingFilmsTotalPage, setNowPlayingFilmsTotalPage] = useState(1);

  const { getPopularSeries, getRatedSeries } = useApiSeries();
  const [popularSeries, setPopularSeries] = useState<ISerie[]>([]);
  const [ratedSeries, setRatedSeries] = useState<ISerie[]>([]);
  const [popularSeriesPage, setPopularSeriesPage] = useState(1);
  const [ratedSeriesPage, setRatedSeriesPage] = useState(1);
  const [popularSeriesTotalPage, setPopularSeriesTotalPage] = useState(1);
  const [ratedSeriesTotalPage, setRatedSeriesTotalPage] = useState(1);

  const [loading, setLoading] = useState(false);

  const handleGetData = async () => {
    setLoading(true);
    Promise.all([
      getPopularFilms({ pageNumber: 1 }),
      getRatedFilms({ pageNumber: 1 }),
      getNowPlayingFilms({ pageNumber: 1 }),
      getPopularSeries({ pageNumber: 1 }),
      getRatedSeries({ pageNumber: 1 }),
    ])
      .then(
        ([
          popularFilms,
          ratedFilms,
          nowPlayingFilms,
          popularSeries,
          ratedSeries,
        ]) => {
          setPopularFilmsData(popularFilms);
          setRatedFilmsData(ratedFilms);
          setNowPlayingFilmsData(nowPlayingFilms);
          setPopularSeriesData(popularSeries);
          setRatedSeriesData(ratedSeries);
        }
      )
      .catch((error) => {
        console.log(error);
        Alert.alert("Erro", "Falha ao buscar filmes");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const setPopularFilmsData = (film: IPageFilms) => {
    setPopularFilms(film.results);
    setPopularFilmsPage(1);
    setPopularFilmsTotalPage(film.total_pages);
  };

  const setRatedFilmsData = (film: IPageFilms) => {
    setRatedFilms(film.results);
    setRatedFilmsPage(1);
    setRatedFilmsTotalPage(film.total_pages);
  };

  const setNowPlayingFilmsData = (film: IPageFilms) => {
    setNowPlayingFilms(film.results);
    setNowPlayingFilmsPage(1);
    setNowPlayingFilmsTotalPage(film.total_pages);
  };

  const setPopularSeriesData = (serie: IPageSeries) => {
    setPopularSeries(serie.results);
    setPopularSeriesPage(1);
    setPopularSeriesTotalPage(serie.total_pages);
  };

  const setRatedSeriesData = (serie: IPageSeries) => {
    setRatedSeries(serie.results);
    setRatedSeriesPage(1);
    setRatedSeriesTotalPage(serie.total_pages);
  };

  const getMorePopularFilms = async () => {
    if (loading || popularFilmsPage >= popularFilmsTotalPage) return;
    setLoading(true);
    try {
      const popular = await getPopularFilms({
        pageNumber: popularFilmsPage + 1,
      });
      setPopularFilms((prev) => [...prev, ...popular.results]);
      setPopularFilmsPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar filmes");
    } finally {
      setLoading(false);
    }
  };

  const getMoreRatedFilms = async () => {
    if (loading || ratedFilmsPage >= ratedFilmsTotalPage) return;
    setLoading(true);
    try {
      const rated = await getRatedFilms({ pageNumber: ratedFilmsPage + 1 });
      setRatedFilms((prev) => [...prev, ...rated.results]);
      setRatedFilmsPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar filmes");
    } finally {
      setLoading(false);
    }
  };

  const getMoreNowPlayingFilms = async () => {
    if (loading || nowPlayingFilmsPage >= nowPlayingFilmsTotalPage) return;
    setLoading(true);
    try {
      const nowPlaying = await getNowPlayingFilms({
        pageNumber: nowPlayingFilmsPage + 1,
      });
      setNowPlayingFilms((prev) => [...prev, ...nowPlaying.results]);
      setNowPlayingFilmsPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar filmes");
    } finally {
      setLoading(false);
    }
  };

  const getMorePopularSeries = async () => {
    if (loading || popularSeriesPage >= popularSeriesTotalPage) return;
    setLoading(true);
    try {
      const popular = await getPopularSeries({
        pageNumber: popularSeriesPage + 1,
      });
      setPopularSeries((prev) => [...prev, ...popular.results]);
      setPopularSeriesPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar serie");
    } finally {
      setLoading(false);
    }
  };

  const getMoreRatedSeries = async () => {
    if (loading || ratedSeriesPage >= ratedSeriesTotalPage) return;
    setLoading(true);
    try {
      const rated = await getRatedSeries({ pageNumber: ratedSeriesPage + 1 });
      setRatedSeries((prev) => [...prev, ...rated.results]);
      setRatedSeriesPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar serie");
    } finally {
      setLoading(false);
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
    popularFilms,
    getMorePopularFilms,
    ratedFilms,
    getMoreRatedFilms,
    nowPlayingFilms,
    getMoreNowPlayingFilms,
    popularSeries,
    getMorePopularSeries,
    ratedSeries,
    getMoreRatedSeries,
    navigateFilmDetails,
    navigateSerieDetails,
  };
}
