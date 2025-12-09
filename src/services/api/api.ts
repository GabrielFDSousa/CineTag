import { IExpoConfig } from "@/types/expoConfig";
import axios from "axios";
import Constantes from "expo-constants";

const apiUrl = "https://api.themoviedb.org/3";
const { apiKey } = Constantes.expoConfig?.extra as IExpoConfig["extra"];

export const api = axios.create({
  baseURL: apiUrl,
  params: {
    api_key: apiKey,
    language: "pt-BR",
  },
});
