import { TouchableOpacityProps } from "react-native";

export interface IStyledButtonProps extends TouchableOpacityProps {
  type?: "primary" | "horizontalCard";
  title: string;
}
