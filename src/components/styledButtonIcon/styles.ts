import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { colors, dimens } = useConstants();

export const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
    height: dimens.buttonHeight,
    width: dimens.buttonHeight,
    backgroundColor: colors.primaryColor,
    borderRadius: dimens.borderRadios,
    paddingHorizontal: dimens.spaceSize,
  },
});
