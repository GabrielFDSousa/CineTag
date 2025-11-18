import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { colors, dimens, fonts } = useConstants();

export const styles = StyleSheet.create({
  input: {
    height: dimens.buttonHeight,
    width: "90%",
    backgroundColor: colors.onBackground,
    borderRadius: dimens.borderRadios,
    paddingHorizontal: dimens.spaceSize,
    fontSize: dimens.fontSize,
    color: colors.textColor,
    fontFamily: fonts.medium,
  },
});
