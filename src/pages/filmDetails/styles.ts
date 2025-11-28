import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens, colors, fonts } = useConstants();

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: dimens.spaceExtraLarge,
    alignItems: "center",
  },
  banner: {
    width: dimens.bannerWidth,
    height: dimens.bannerHeight,
  },
  containerInfos: {
    width: "100%",
  },
  contentContainerInfos: {
    paddingHorizontal: "5%",
    paddingTop: dimens.spaceSize,
    paddingBottom: dimens.spaceLarge,
    gap: dimens.spaceMin,
  },
  title: {
    color: colors.textColor,
    fontSize: dimens.fontSizeTitle,
    fontFamily: fonts.medium,
  },
  subTitle: {
    color: colors.inactiveTextColor,
    fontSize: dimens.fontSizeLabels,
    fontFamily: fonts.medium,
  },
  label: {
    color: colors.textColor,
    fontSize: dimens.fontSizeLabels,
    fontFamily: fonts.medium,
  },
  description: {
    color: colors.textColor,
    fontSize: dimens.fontSize,
    fontFamily: fonts.regular,
    textAlign: "justify",
  },
  containerRow: {
    flexDirection: "row",
    gap: dimens.spaceSize,
    alignItems: "center",
    marginTop: dimens.spaceMin,
  },
});
