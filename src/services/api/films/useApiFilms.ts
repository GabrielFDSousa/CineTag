import { api } from "../api";
import { RoutesPathFilms } from "./RoutesPathFilms";
import { IPaginatedRoute } from "./typesRequestFilms";
import { IPageFilms } from "./typesResponseFilms";

export default function useApiFilms() {
  async function getPopular({ pageNumber }: IPaginatedRoute) {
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

  async function getRated({ pageNumber }: IPaginatedRoute) {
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

  async function getNowPlaying({ pageNumber }: IPaginatedRoute) {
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

  return {
    getPopular,
    getRated,
    getNowPlaying,
  };
}
