import { TouchableOpacityProps } from "react-native";

export interface IPosterProps extends TouchableOpacityProps {
  type: "ListHorizontal" | "columnVertical";
  title: string;
  urlPoster: string;
}
