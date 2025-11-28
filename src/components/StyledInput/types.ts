import { TextInputProps } from "react-native";

export interface IStyledInputProps extends TextInputProps {
  type?: "default" | "flex";
  alertError?: boolean;
}
