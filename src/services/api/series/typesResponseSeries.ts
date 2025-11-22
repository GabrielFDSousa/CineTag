import { IGenre } from "../genres/typesResponseGenres";

export interface IPageSeries {
  page: number;
  results: ISerie[];
  total_pages: number;
  total_results: number;
}

export interface ISerie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string;
  first_air_date: string;
  name: string;
  vote_average: number;
  vote_count: number;
}

export interface ISeason {
  air_date: string | null;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  season_number: number;
  vote_average: number;
}

//Campos não implementados do retorno: created_by, spoken_languages, production_countries, production_companies, networks, next_episode_to_air, last_episode_to_air
export interface ISerieDetails {
  adult: boolean;
  backdrop_path: string;
  episode_run_time: number[];
  first_air_date: string;
  genres: IGenre[];
  homepage: string;
  id: number;
  in_production: boolean;
  languages: string[];
  last_air_date: string;
  name: string;
  number_of_episodes: number;
  number_of_seasons: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string;
  seasons: ISeason[];
  status: string;
  tagline: string;
  type: string;
  vote_average: number;
  vote_count: number;
}
