import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { colors, dimens, fonts } = useConstants();
export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    color: colors.textColor,
    fontFamily: fonts.medium,
    fontSize: dimens.fontSizeTitle,
    textAlign: "center",
    marginBottom: dimens.spaceMin,
  },
  searchContainer: {
    paddingHorizontal: "5%",
    flexDirection: "row",
    gap: dimens.spaceSmall,
  },
  buttonTypeTitle: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: dimens.buttonHeight,
    borderRadius: dimens.borderRadios,
    borderColor: colors.inactiveTextColor,
    borderWidth: dimens.borderWidth,
  },
  buttonTypeTitleSelected: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: dimens.buttonHeight,
    backgroundColor: colors.primaryColor,
    borderRadius: dimens.borderRadios,
  },
  textButton: {
    color: colors.textColor,
    fontFamily: fonts.medium,
    fontSize: dimens.fontSizeLabels,
  },
});
