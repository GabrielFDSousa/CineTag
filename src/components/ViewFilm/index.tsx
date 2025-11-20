import useApiImage from "@/services/api/images/useApiImages";
import { Image, Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { IViewFilmProps } from "./types";

export default function ViewFilm({ film, type, ...rest }: IViewFilmProps) {
  const { assembleUrlImageW200 } = useApiImage();
  return (
    <TouchableOpacity style={styles.container} {...rest}>
      <Image
        style={styles.banner}
        source={{
          uri: assembleUrlImageW200(film.poster_path),
        }}
      />
      <Text numberOfLines={2} ellipsizeMode="tail" style={styles.title}>
        {film.title}
      </Text>
    </TouchableOpacity>
  );
}
