import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { colors, dimens, fonts } = useConstants();

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.transparentBackgroundColor,
  },
  modal: {
    backgroundColor: colors.backgroundSecundary,
    paddingVertical: dimens.spaceSize,
    width: "90%",
    maxHeight: "60%",
    borderRadius: dimens.borderRadios,
    alignItems: "center",
  },
  headerModal: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: dimens.spaceMedium,
    paddingHorizontal: "5%",
    borderBottomWidth: dimens.borderWidth,
    borderBottomColor: colors.inactiveTextColor,
    gap: dimens.spaceSize,
  },
  title: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: dimens.fontSizeTitle,
    color: colors.textColor,
  },
  list: {
    width: "100%",
    paddingHorizontal: "5%",
  },
  contentList: {
    minHeight: "40%",
    gap: dimens.spaceMin,
    paddingVertical: dimens.spaceSize,
  },
  buttonItem: {
    justifyContent: "center",
    paddingHorizontal: dimens.spaceMedium,
    minHeight: dimens.buttonHeight,
  },
  buttonItemSelected: {
    justifyContent: "center",
    paddingHorizontal: dimens.spaceMedium,
    minHeight: dimens.buttonHeight,
    backgroundColor: colors.onBackground,
    borderRadius: dimens.borderRadios,
  },
  textButton: {
    fontFamily: fonts.regular,
    fontSize: dimens.fontSizeLabels,
    color: colors.textColor,
  },
});
