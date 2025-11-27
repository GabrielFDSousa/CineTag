import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens, fonts, colors } = useConstants();
export const styles = StyleSheet.create({
  containerHorizontal: {
    gap: dimens.spaceSmall,
    width: dimens.cardHorizontalWidth,
  },
  posterHorizontal: {
    width: dimens.cardHorizontalWidth,
    height: dimens.cardHorizontalHeight,
    borderRadius: dimens.borderSmall,
  },
  title: {
    width: "100%",
    color: colors.textColor,
    fontSize: dimens.fontSize,
    fontFamily: fonts.bold,
  },
  containerVertical: {
    gap: dimens.spaceSmall,
    width: dimens.cardVertitalWidth,
  },
  posterVertical: {
    width: dimens.cardVertitalWidth,
    height: dimens.cardVertitalHeight,
    borderRadius: dimens.borderSmall,
  },
});
