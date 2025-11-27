import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens } = useConstants();

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  searchContainer: {
    paddingHorizontal: "5%",
    flexDirection: "row",
    gap: dimens.spaceSmall,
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
