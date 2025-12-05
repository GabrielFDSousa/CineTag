import { TypeTitle } from "@/services/dataBase/types";
import { api } from "../api";
import { RoutesPathVideos } from "./RoutesPathVideos";
import { IGetVideosParams } from "./typesRequestVideos";
import { IVideo, IVideoResult } from "./typesResponseVideos";

export default function useApiVideos() {
  async function getVideos({ id, typeTytle }: IGetVideosParams) {
    const preFixReq =
      typeTytle === TypeTitle.serie
        ? RoutesPathVideos.serie
        : RoutesPathVideos.film;
    try {
      const { data } = await api.get<IVideo>(`${preFixReq}/${id}/videos`);
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  function filterByYoutubeVideos(videos: IVideoResult[]) {
    try {
      const youtubeVideosBr = videos.filter(
        (video) => video.site === "YouTube"
      );
      return youtubeVideosBr;
    } catch {
      return videos;
    }
  }

  return {
    getVideos,
    filterByYoutubeVideos,
  };
}
