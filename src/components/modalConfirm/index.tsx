import StyledButton from "@/components/styledButton";
import StyledButtonIcon from "@/components/styledButtonIcon";
import React from "react";
import { Modal, Text, View } from "react-native";
import { styles } from "./styles";
import { IModalConfimProps } from "./types";

export function ModalConfirm({ title, onConfirm, ...rest }: IModalConfimProps) {
  return (
    <Modal {...rest}>
      <View style={styles.container}>
        <View style={styles.modal}>
          <View style={styles.headerModal}>
            <Text style={styles.title}>{title}</Text>
            <StyledButtonIcon iconName="x" onPress={rest.onRequestClose} />
          </View>
          <StyledButton title="Confirmar" type="primary" onPress={onConfirm} />
          <StyledButton
            title="Cancelar"
            type="secondary"
            onPress={rest.onRequestClose}
          />
        </View>
      </View>
    </Modal>
  );
}
