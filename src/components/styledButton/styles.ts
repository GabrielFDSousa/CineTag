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
  primary: {
    justifyContent: "center",
    alignItems: "center",
    height: dimens.buttonHeight,
    width: "90%",
    backgroundColor: colors.onBackground,
    borderRadius: dimens.borderRadios,
    paddingHorizontal: dimens.spaceSize,
  },
  secondary: {
    justifyContent: "center",
    alignItems: "center",
    height: dimens.buttonHeight,
    width: "90%",
    paddingHorizontal: dimens.spaceSize,
    borderRadius: dimens.borderRadios,
    borderColor: colors.inactiveTextColor,
    borderWidth: dimens.borderWidth,
  },
  card: {
    justifyContent: "center",
    alignItems: "center",
    width: dimens.screenWidth * 0.4,
    height: dimens.screenWidth * 0.5,
    backgroundColor: colors.onBackground,
    borderRadius: dimens.borderRadios,
    paddingHorizontal: dimens.spaceLarge,
  },
  horizontalCard: {
    justifyContent: "center",
    alignItems: "center",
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
  titleBold: {
    fontSize: dimens.fontSizeLabels,
    color: colors.textColor,
    fontFamily: fonts.bold,
    textAlign: "center",
  },
});
