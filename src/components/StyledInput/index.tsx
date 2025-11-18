import useConstants from "@/hooks/useConstants";
import { TextInput, TextInputProps } from "react-native";
import { styles } from "./styles";

export default function StyledInput(props: TextInputProps) {
  const { colors } = useConstants();
  return (
    <TextInput
      style={styles.input}
      placeholderTextColor={colors.placeholderTextColor}
      {...props}
    />
  );
}
