import { IGenre } from "@/services/api/genres/typesResponseGenres";
import { ModalProps } from "react-native";

export interface IModalGenresProps extends ModalProps {
  genres: IGenre[];
  genreSelected: IGenre | null;
  setGenre: (genre: IGenre | null) => void;
}
