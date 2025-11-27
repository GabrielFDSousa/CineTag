import { api } from "@/services/api/api";
import { IPaginatedRoute } from "@/services/api/types";
import { RoutesPathFilms } from "./RoutesPathFilms";
import { IGetFilmsByNameParams } from "./typesRequestFilms";
import { IFilmDetails, IPageFilms } from "./typesResponseFilms";

export default function useApiFilms() {
  async function getPopularFilms({ pageNumber }: IPaginatedRoute) {
    try {
      const { data } = await api.get<IPageFilms>(RoutesPathFilms.popular, {
        params: {
          page: pageNumber,
        },
      });
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getRatedFilms({ pageNumber }: IPaginatedRoute) {
    try {
      const { data } = await api.get<IPageFilms>(RoutesPathFilms.topRated, {
        params: {
          page: pageNumber,
        },
      });
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getNowPlayingFilms({ pageNumber }: IPaginatedRoute) {
    try {
      const { data } = await api.get<IPageFilms>(RoutesPathFilms.nowPlaying, {
        params: {
          page: pageNumber,
        },
      });
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getFilmDetails(filmId: number) {
    try {
      const { data } = await api.get<IFilmDetails>(
        `${RoutesPathFilms.filmDetails}/${filmId}`
      );
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getFilmsByName({
    filmName,
    pageNumber,
  }: IGetFilmsByNameParams) {
    try {
      const { data } = await api.get<IPageFilms>(
        `${RoutesPathFilms.searchFilms}`,
        {
          params: {
            page: pageNumber,
            query: filmName,
          },
        }
      );
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  return {
    getPopularFilms,
    getRatedFilms,
    getNowPlayingFilms,
    getFilmDetails,
    getFilmsByName,
  };
}
