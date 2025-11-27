import { Octicons } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacityProps } from "react-native";

export interface IStyledButtonIconProps extends TouchableOpacityProps {
  type?: "default";
  iconName: React.ComponentProps<typeof Octicons>["name"];
}
