import { api } from "@/services/api/api";
import { IPaginatedRoute } from "@/services/api/types";
import { RoutesPathSeries } from "./RoutesPathSeries";
import { IGetSerieByNameParams } from "./typesRequestSeries";
import { IPageSeries, ISerieDetails } from "./typesResponseSeries";

export default function useApiSeries() {
  async function getPopularSeries({ pageNumber }: IPaginatedRoute) {
    try {
      const { data } = await api.get<IPageSeries>(RoutesPathSeries.popular, {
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

  async function getRatedSeries({ pageNumber }: IPaginatedRoute) {
    try {
      const { data } = await api.get<IPageSeries>(RoutesPathSeries.topRated, {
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

  async function getSerieDetails(serieId: number) {
    try {
      const { data } = await api.get<ISerieDetails>(
        `${RoutesPathSeries.serieDetails}/${serieId}`
      );
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getSeriesByName({
    serieName,
    pageNumber,
  }: IGetSerieByNameParams) {
    try {
      const { data } = await api.get<IPageSeries>(
        `${RoutesPathSeries.searchSeries}`,
        {
          params: {
            page: pageNumber,
            query: serieName,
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
    getPopularSeries,
    getRatedSeries,
    getSerieDetails,
    getSeriesByName,
  };
}
