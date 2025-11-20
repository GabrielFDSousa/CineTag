import { IFilm, IPageFilms } from "@/services/api/films/typesResponseFilms";
import useApiFilms from "@/services/api/films/useApiFilms";
import { useState } from "react";
import { Alert } from "react-native";

export default function useHome() {
  const { getPopular, getRated, getNowPlaying } = useApiFilms();
  const [popularFilms, setPopularFilms] = useState<IFilm[]>([]);
  const [ratedFilms, setRatedFilms] = useState<IFilm[]>([]);
  const [nowPlayingFilms, setNowPlayingFilms] = useState<IFilm[]>([]);
  const [popularPage, setPopularPage] = useState(1);
  const [ratedPage, setRatedPage] = useState(1);
  const [nowPlayingPage, setNowPlayingPage] = useState(1);
  const [popularTotalPage, setPopularTotalPage] = useState(1);
  const [ratedTotalPage, setRatedTotalPage] = useState(1);
  const [nowPlayingTotalPage, setNowPlayingTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleGetData = async () => {
    setLoading(true);
    Promise.all([
      getPopular({ pageNumber: 1 }),
      getRated({ pageNumber: 1 }),
      getNowPlaying({ pageNumber: 1 }),
    ])
      .then(([popular, rated, nowPlaying]) => {
        setPopularFilmsData(popular);
        setRatedFilmsData(rated);
        setNowPlayingFilmsData(nowPlaying);
      })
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
    setPopularPage(1);
    setPopularTotalPage(film.total_pages);
  };

  const setRatedFilmsData = (film: IPageFilms) => {
    setRatedFilms(film.results);
    setRatedPage(1);
    setRatedTotalPage(film.total_pages);
  };

  const setNowPlayingFilmsData = (film: IPageFilms) => {
    setNowPlayingFilms(film.results);
    setNowPlayingPage(1);
    setNowPlayingTotalPage(film.total_pages);
  };

  const getMorePopularFilms = async () => {
    if (loading || popularPage >= popularTotalPage) return;
    setLoading(true);
    try {
      const popular = await getPopular({ pageNumber: popularPage + 1 });
      setPopularFilms((prev) => [...prev, ...popular.results]);
      setPopularPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar filmes");
    } finally {
      setLoading(false);
    }
  };

  const getMoreRatedFilms = async () => {
    if (loading || ratedPage >= ratedTotalPage) return;
    setLoading(true);
    try {
      const rated = await getRated({ pageNumber: ratedPage + 1 });
      setRatedFilms((prev) => [...prev, ...rated.results]);
      setRatedPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar filmes");
    } finally {
      setLoading(false);
    }
  };

  const getMoreNowPlayingFilms = async () => {
    if (loading || nowPlayingPage >= nowPlayingTotalPage) return;
    setLoading(true);
    try {
      const nowPlaying = await getNowPlaying({
        pageNumber: nowPlayingPage + 1,
      });
      setNowPlayingFilms((prev) => [...prev, ...nowPlaying.results]);
      setNowPlayingPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar filmes");
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGetData,
    popularFilms,
    getMorePopularFilms,
    ratedFilms,
    getMoreRatedFilms,
    nowPlayingFilms,
    getMoreNowPlayingFilms,
  };
}
