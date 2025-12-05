import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens, colors, fonts } = useConstants();

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingBottom: dimens.spaceExtraLarge,
  },
  banner: {
    width: dimens.bannerWidth,
    height: dimens.bannerHeight,
  },
  contentContainerScroll: {
    paddingTop: dimens.spaceSize,
    paddingBottom: dimens.spaceLarge,
  },
  containerInfos: {
    marginTop: dimens.spaceSize,
    paddingHorizontal: "5%",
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
  containerYoutubePlayer: {
    marginTop: dimens.spaceLarge,
    paddingHorizontal: "5%",
  },
});
