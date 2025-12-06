import React, { useEffect } from "react";
import { Modal, Text, View } from "react-native";

import BackgroundGradient from "@/components/linearGradient";
import { ModalConfirm } from "@/components/modalConfirm";
import StyledButton from "@/components/styledButton";
import StyledButtonIcon from "@/components/styledButtonIcon";
import { StyledFlatList } from "@/components/StyledFlatList";
import StyledInput from "@/components/StyledInput";
import { Controller } from "react-hook-form";
import { styles } from "./styles";
import useLists from "./useLists";

export function Lists() {
  const {
    lists,
    handleGetData,
    visibleModalAddList,
    setVisibleModalAddList,
    control,
    handleSubmit,
    handleCreateList,
    navigateToDetails,
    visibleModalDeleteList,
    setVisibleModalDeleteList,
    listSelected,
    handleSelecList,
    handleDeleteList,
  } = useLists();

  useEffect(() => {
    handleGetData();
  }, []);
  return (
    <BackgroundGradient>
      <View style={styles.container}>
        <StyledButton
          title="Criar nova lista"
          onPress={() => setVisibleModalAddList(true)}
        />
        <StyledFlatList
          type="twoColumnsVertical"
          data={lists}
          renderItem={({ item }) => (
            <StyledButton
              title={item.name}
              type="card"
              onPress={() =>
                navigateToDetails({
                  cdList: String(item.cdList),
                  nmList: item.name,
                })
              }
              onLongPress={() => handleSelecList(item)}
            />
          )}
        />
      </View>
      <Modal
        transparent
        visible={visibleModalAddList}
        onRequestClose={() => setVisibleModalAddList(false)}
      >
        <View style={styles.containerModal}>
          <View style={styles.modal}>
            <View style={styles.headerModal}>
              <Text style={styles.title}>Criar nova lista</Text>
              <StyledButtonIcon
                iconName="x"
                onPress={() => setVisibleModalAddList(false)}
              />
            </View>
            <Controller
              control={control}
              name="name"
              render={({ field, fieldState }) => (
                <StyledInput
                  placeholder="Nome da lista"
                  value={field.value}
                  onChangeText={field.onChange}
                  maxLength={20}
                  alertError={fieldState.error && true}
                />
              )}
            />
            <Controller
              control={control}
              name="description"
              render={({ field, fieldState }) => (
                <StyledInput
                  placeholder="Descrição"
                  multiline
                  value={field.value}
                  onChangeText={field.onChange}
                  maxLength={220}
                  alertError={fieldState.error && true}
                />
              )}
            />
            <StyledButton
              title="Criar"
              onPress={handleSubmit(handleCreateList)}
            />
          </View>
        </View>
      </Modal>
      <ModalConfirm
        title={`Deletar lista ${listSelected?.name}?`}
        transparent
        visible={visibleModalDeleteList}
        onRequestClose={() => setVisibleModalDeleteList(false)}
        onConfirm={handleDeleteList}
      />
    </BackgroundGradient>
  );
}
