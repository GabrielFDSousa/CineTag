import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens } = useConstants();
export const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },
  contentScroll: {
    gap: dimens.spaceSize,
    paddingHorizontal: "5%",
  },
});
