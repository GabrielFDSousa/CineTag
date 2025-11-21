import { TouchableOpacityProps } from "react-native";

export interface IPosterProps extends TouchableOpacityProps {
  type: "ListHorizontal";
  title: string;
  urlPoster: string;
}
