import { IExpoConfig } from "@/types/expoConfig";
import axios from "axios";
import Constantes from "expo-constants";

const { apiUrl, apiUrlImages, apiKey } = Constantes.expoConfig
  ?.extra as IExpoConfig["extra"];

export const api = axios.create({
  baseURL: apiUrl,
  params: {
    api_key: apiKey,
    language: "pt-BR",
  },
});

export const apiImages = axios.create({
  baseURL: apiUrlImages,
  params: {
    api_key: apiKey,
  },
});
