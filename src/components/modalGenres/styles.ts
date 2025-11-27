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
    maxHeight: "80%",
    borderRadius: dimens.borderRadios,
    alignItems: "center",
  },
  headerModal: {
    flexDirection: "row",
    alignItems: "center",
    padding: dimens.spaceMedium,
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
    flexDirection: "row",
    justifyContent: "flex-start",
    width: "100%",
    flexWrap: "wrap",
    padding: dimens.spaceSize,
    gap: dimens.spaceSmall,
  },
  buttonGenre: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: dimens.spaceMedium,
    minHeight: dimens.buttonHeight,
    borderRadius: dimens.borderRadios,
    borderWidth: dimens.borderWidth,
    borderColor: colors.inactiveTextColor,
  },
  buttonGenreSelected: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.primaryColor,
    paddingHorizontal: dimens.spaceMedium,
    minHeight: dimens.buttonHeight,
    borderRadius: dimens.borderRadios,
  },
  textButton: {
    fontFamily: fonts.regular,
    fontSize: dimens.fontSize,
    color: colors.textColor,
  },
});
