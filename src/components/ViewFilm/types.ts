import { IFilm } from "@/services/api/films/typesResponseFilms";
import { TouchableOpacityProps } from "react-native";

export interface IViewFilmProps extends TouchableOpacityProps {
  type: "ListHorizontal";
  film: IFilm;
}
