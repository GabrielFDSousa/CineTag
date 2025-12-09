import { IExpoConfig } from "@/types/expoConfig";
import Constantes from "expo-constants";

export default function useApiImage() {
  const apiUrlImages = "https://image.tmdb.org/t/p";
  const { apiKey } = Constantes.expoConfig?.extra as IExpoConfig["extra"];

  function assembleUrlImageW200(imagePath: string) {
    return `${apiUrlImages}/w200${imagePath}?api_key=${apiKey}`;
  }

  function assembleUrlImageW300(imagePath: string) {
    return `${apiUrlImages}/w300${imagePath}?api_key=${apiKey}`;
  }

  function assembleUrlImageW500(imagePath: string) {
    return `${apiUrlImages}/w500${imagePath}?api_key=${apiKey}`;
  }

  return {
    assembleUrlImageW200,
    assembleUrlImageW300,
    assembleUrlImageW500,
  };
}
