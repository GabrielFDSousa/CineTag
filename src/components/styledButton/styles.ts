import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { colors, dimens, fonts } = useConstants();

export const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
    height: dimens.buttonHeight,
    width: "90%",
    backgroundColor: colors.primaryColor,
    borderRadius: dimens.borderRadios,
    paddingHorizontal: dimens.spaceSize,
  },
  horizontalCard: {
    justifyContent: "center",
    alignItems: "center",
    flexGrow: 0,
    height: dimens.buttonMedium,
    backgroundColor: colors.onBackground,
    borderRadius: dimens.borderRadios,
    paddingHorizontal: dimens.spaceLarge,
  },
  title: {
    fontSize: dimens.fontSizeLabels,
    color: colors.textColor,
    fontFamily: fonts.medium,
  },
});
