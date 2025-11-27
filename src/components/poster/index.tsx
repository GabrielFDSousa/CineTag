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

  const handleSelectStyleContainer = (type: IPosterProps["type"]) => {
    if (type === "columnVertical") return styles.containerVertical;
    return styles.containerHorizontal;
  };

  const handleSelectStylePoster = (type: IPosterProps["type"]) => {
    if (type === "columnVertical") return styles.posterVertical;
    return styles.posterHorizontal;
  };
  return (
    <TouchableOpacity style={handleSelectStyleContainer(type)} {...rest}>
      <Image
        style={handleSelectStylePoster(type)}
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
