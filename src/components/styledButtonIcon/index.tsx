import useConstants from "@/hooks/useConstants";
import { Octicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { IStyledButtonIconProps } from "./types";

export default function StyledButtonIcon({
  type,
  iconName,
  ...rest
}: IStyledButtonIconProps) {
  const { colors, dimens } = useConstants();
  return (
    <TouchableOpacity {...rest} style={styles.button}>
      <Octicons
        name={iconName}
        size={dimens.iconSize}
        color={colors.textColor}
      />
    </TouchableOpacity>
  );
}
