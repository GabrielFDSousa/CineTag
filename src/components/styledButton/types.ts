import { TouchableOpacityProps } from "react-native";

export interface IStyledButtonProps extends TouchableOpacityProps {
  type?: "default" | "primary" | "secondary" | "card" | "horizontalCard";
  title: string;
}
