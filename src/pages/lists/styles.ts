import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens, colors, fonts } = useConstants();
export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },

  containerModal: {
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
    gap: dimens.spaceSize,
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
});
