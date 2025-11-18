import useConstants from "@/hooks/useConstants";
import { LinearGradient } from "expo-linear-gradient";
import { ReactNode } from "react";
import { View } from "react-native";

export default function BackgroundGradient({
  children,
}: {
  children: ReactNode;
}) {
  const { colors } = useConstants();

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={[colors.backgroundSecundary, colors.background]}
        style={{ flex: 1 }}
      >
        {children}
      </LinearGradient>
    </View>
  );
}
