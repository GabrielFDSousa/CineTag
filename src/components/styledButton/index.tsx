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
    if (type === "primary") return styles.primary;
    if (type === "secondary") return styles.secondary;
    if (type === "card") return styles.card;
    return styles.button;
  };

  const handleSelectStyleTitle = (type: IStyledButtonProps["type"]) => {
    if (type === "card") return styles.titleBold;
    return styles.title;
  };
  return (
    <TouchableOpacity {...rest} style={handleSelectStyleButton(type)}>
      <Text style={handleSelectStyleTitle(type)}>{title}</Text>
    </TouchableOpacity>
  );
}
