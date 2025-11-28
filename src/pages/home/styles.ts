import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens, colors, fonts } = useConstants();

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: dimens.spaceSize,
    paddingTop: dimens.spaceSmall,
  },
  contentScroll: {
    gap: dimens.spaceSize,
    paddingBottom: dimens.spaceLarge,
  },
  label: {
    color: colors.textColor,
    fontFamily: fonts.bold,
    fontSize: dimens.fontSizeLabels,
    marginHorizontal: "5%",
  },
  viewLoadPosters: {
    justifyContent: "center",
    alignItems: "center",
    width: "90%",
    marginHorizontal: "auto",
    backgroundColor: colors.transparentBackgroundColor,
    borderRadius: dimens.borderRadios,
    height: dimens.cardHorizontalHeight,
    marginBottom: dimens.fontSizeTitle,
  },
});
