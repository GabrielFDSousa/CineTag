import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { IStyledButtonProps } from "./types";

export default function StyledButton({
  type,
  title,
  ...rest
}: IStyledButtonProps) {
  const handleSelectStyleButton = (type: IStyledButtonProps["type"]) => {
    if (type === "horizontalCard") return styles.horizontalCard;
    return styles.button;
  };
  return (
    <TouchableOpacity {...rest} style={handleSelectStyleButton(type)}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}
