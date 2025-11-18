import useConstants from "@/hooks/useConstants";
import { StyleSheet } from "react-native";

const { dimens } = useConstants();

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: dimens.spaceMedium,
  },
  logo: {
    width: "80%",
    resizeMode: "contain",
    marginBottom: dimens.spaceLarge,
  },
});
