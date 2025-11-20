import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens, colors, fonts } = useConstants();

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "flex-start",
    gap: dimens.spaceSize,
  },
  header: {
    paddingHorizontal: "5%",
    gap: dimens.spaceMin,
    width: "100%",
  },
  title: {
    color: colors.textColor,
    fontFamily: fonts.medium,
    fontSize: dimens.fontSize,
  },
  userName: {
    color: colors.textColor,
    fontFamily: fonts.bold,
    fontSize: dimens.fontSizeTitle,
  },
  label: {
    color: colors.textColor,
    fontFamily: fonts.bold,
    fontSize: dimens.fontSizeLabels,
    marginHorizontal: "5%",
  },
});
