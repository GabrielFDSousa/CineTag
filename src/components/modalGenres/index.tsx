import StyledButtonIcon from "@/components/styledButtonIcon";
import React from "react";
import { FlatList, Modal, Text, TouchableOpacity, View } from "react-native";
import StyledButton from "../styledButton";
import { styles } from "./styles";
import { IModalGenresProps } from "./types";

export default function ModalGenres({
  genres,
  genreSelected,
  setGenre,
  ...rest
}: IModalGenresProps) {
  return (
    <Modal {...rest}>
      <View style={styles.container}>
        <View style={styles.modal}>
          <View style={styles.headerModal}>
            <Text style={styles.title}>Gêneros</Text>
            <StyledButtonIcon iconName="x" onPress={rest.onRequestClose} />
          </View>
          <FlatList
            contentContainerStyle={styles.list}
            data={genres}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => setGenre(item)}
                style={
                  genreSelected?.id === item.id
                    ? styles.buttonGenreSelected
                    : styles.buttonGenre
                }
              >
                <Text style={styles.textButton}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
          <StyledButton title="Limpar filtros" onPress={() => setGenre(null)} />
        </View>
      </View>
    </Modal>
  );
}
