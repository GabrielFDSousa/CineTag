import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { colors, dimens, fonts } = useConstants();

export const styles = StyleSheet.create({
  input: {
    flex: 1,
    minHeight: dimens.buttonHeight,
    backgroundColor: colors.onBackground,
    borderRadius: dimens.borderRadios,
    paddingHorizontal: dimens.spaceSize,
    fontSize: dimens.fontSize,
    color: colors.textColor,
    fontFamily: fonts.medium,
  },
});
