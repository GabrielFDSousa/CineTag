import useApiImage from "@/services/api/images/useApiImages";
import { Image, Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { IPosterProps } from "./types";

export default function Poster({
  title,
  urlPoster,
  type,
  ...rest
}: IPosterProps) {
  const { assembleUrlImageW200 } = useApiImage();
  return (
    <TouchableOpacity style={styles.container} {...rest}>
      <Image
        style={styles.banner}
        source={{
          uri: assembleUrlImageW200(urlPoster),
        }}
      />
      <Text numberOfLines={2} ellipsizeMode="tail" style={styles.title}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
