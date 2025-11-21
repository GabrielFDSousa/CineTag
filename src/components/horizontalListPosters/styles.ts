import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens } = useConstants();
export const styles = StyleSheet.create({
  flatList: {
    flexGrow: 0,
  },
  contentFlatList: {
    gap: dimens.spaceSize,
    paddingHorizontal: "5%",
  },
});
