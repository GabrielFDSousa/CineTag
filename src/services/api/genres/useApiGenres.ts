import { api } from "@/services/api/api";
import { RoutesPathGenres } from "./RoutesPathGenres";
import { IListGenres } from "./typesResponseGenres";

export default function useApiGenres() {
  async function getFilmsGenres() {
    try {
      const { data } = await api.get<IListGenres>(RoutesPathGenres.filmGenres);
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getSeriesGenres() {
    try {
      const { data } = await api.get<IListGenres>(RoutesPathGenres.serieGenres);
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  return {
    getFilmsGenres,
    getSeriesGenres,
  };
}
