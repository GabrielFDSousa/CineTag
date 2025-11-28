import useConstants from "@/hooks/useConstants";
import { TextInput } from "react-native";
import { styles } from "./styles";
import { IStyledInputProps } from "./types";

export default function StyledInput({
  type,
  alertError,
  ...rest
}: IStyledInputProps) {
  const { colors } = useConstants();

  const handleSelectTextInput = (type: IStyledInputProps["type"]) => {
    if (type === "flex") return styles.inputFlex;
    return styles.input;
  };
  return (
    <TextInput
      style={[
        handleSelectTextInput(type),
        rest.multiline && styles.multiline,
        alertError && styles.withError,
      ]}
      placeholderTextColor={colors.placeholderTextColor}
      {...rest}
    />
  );
}
