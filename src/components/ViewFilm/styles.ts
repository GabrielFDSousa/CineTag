import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens, fonts, colors } = useConstants();
export const styles = StyleSheet.create({
  container: {
    gap: dimens.spaceSmall,
    width: dimens.screenWidth * 0.3,
  },
  banner: {
    width: "100%",
    height: dimens.screenWidth * 0.3 * 1.5,
    borderRadius: dimens.borderSmall,
  },
  title: {
    width: "100%",
    color: colors.textColor,
    fontSize: dimens.fontSize,
    fontFamily: fonts.bold,
  },
});
