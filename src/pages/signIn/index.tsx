import logo from "@/assets/images/logo.png";
import BackgroundGradient from "@/components/linearGradient";
import StyledButton from "@/components/styledButton";
import StyledInput from "@/components/StyledInput";
import React from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import { styles } from "./styles";

export function SignIn() {
  return (
    <BackgroundGradient>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <Pressable style={styles.container} onPress={Keyboard.dismiss}>
          <Image source={logo} style={styles.logo} />
          <StyledInput placeholder="Informe seu email" />
          <StyledInput placeholder="Informe sua senha" />
          <StyledButton title="Acessar" />
        </Pressable>
      </KeyboardAvoidingView>
    </BackgroundGradient>
  );
}
