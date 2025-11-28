import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens } = useConstants();
export const styles = StyleSheet.create({
  listHorizontal: {
    flexGrow: 0,
  },
  contentListHorizontal: {
    gap: dimens.spaceSize,
    paddingHorizontal: "5%",
  },

  contentContainerList: {
    gap: dimens.spaceSize,
    paddingTop: dimens.spaceMedium,
    paddingBottom: 80,
  },
  containerColumnList: {
    justifyContent: "space-evenly",
    gap: dimens.spaceSize,
    width: dimens.screenWidth,
  },
});
