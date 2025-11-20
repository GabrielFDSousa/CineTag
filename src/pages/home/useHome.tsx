import { IFilm } from "@/services/api/films/typesResponseFilms";
import useApiFilms from "@/services/api/films/useApiFilms";
import { useState } from "react";

export default function useHome() {
  const { getPopular } = useApiFilms();
  const [popularFilms, setPopularFilms] = useState<IFilm[]>([]);

  const handleGetData = async () => {
    try {
      const { data } = await getPopular();

      setPopularFilms(data.results);
    } catch {
      alert("erro");
    }
  };

  return {
    handleGetData,
    popularFilms,
  };
}
