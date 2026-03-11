import axios from "axios";

const apiUrl = "https://api.themoviedb.org/3";
const apiKey = "68d2922e3973221ff52e5f8daed592f6";

export const api = axios.create({
  baseURL: apiUrl,
  params: {
    api_key: apiKey,
    language: "pt-BR",
  },
});
