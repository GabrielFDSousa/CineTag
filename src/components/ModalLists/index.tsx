import React, { useEffect } from "react";
import { FlatList, Modal, Text, TouchableOpacity, View } from "react-native";
import StyledButton from "../styledButton";
import StyledButtonIcon from "../styledButtonIcon";
import { styles } from "./styles";
import { IModalListsProps } from "./types";
import useModalLists from "./useModalLists";

export function ModalLists({
  setCdList,
  cdListSelected,
  handleSaveTitle,
  ...rest
}: IModalListsProps) {
  const { handleGetData, lists } = useModalLists();

  useEffect(() => {
    handleGetData();
  }, []);
  return (
    <Modal {...rest}>
      <View style={styles.container}>
        <View style={styles.modal}>
          <View style={styles.headerModal}>
            <Text style={styles.title}>Listas</Text>
            <StyledButtonIcon iconName="x" onPress={rest.onRequestClose} />
          </View>
          <FlatList
            showsVerticalScrollIndicator={false}
            style={styles.list}
            contentContainerStyle={styles.contentList}
            data={lists}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  setCdList(item.cdList);
                }}
                style={
                  item.cdList === cdListSelected
                    ? styles.buttonItemSelected
                    : styles.buttonItem
                }
              >
                <Text style={styles.textButton}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
          <StyledButton title="Salvar" onPress={handleSaveTitle} />
        </View>
      </View>
    </Modal>
  );
}
