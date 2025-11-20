import { api } from "../api";
import { RoutesPathFilms } from "./RoutesPathFilms";
import { IPageFilms } from "./typesResponseFilms";

export default function useApiFilms() {
  async function getPopular() {
    try {
      const response = await api.get<IPageFilms>(RoutesPathFilms.popular);
      return response;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  return {
    getPopular,
  };
}
