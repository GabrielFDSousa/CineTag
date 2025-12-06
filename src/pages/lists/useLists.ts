import { IListDatabase } from "@/services/dataBase/lists/types";
import useListsDatabase from "@/services/dataBase/lists/useLists";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Alert } from "react-native";
import { ListDetailsPageParams } from "../listDetails/types";
import { addListSchema, AddListSchema } from "./addListSchema";

export default function useLists() {
  const { getLists, createList, deleteList } = useListsDatabase();
  const { control, handleSubmit, reset } = useForm<AddListSchema>({
    defaultValues: {
      name: "",
      description: "",
    },
    resolver: zodResolver(addListSchema),
  });

  const [lists, setLists] = useState<IListDatabase[]>([]);
  const [listSelected, setListSelected] = useState<IListDatabase | null>(null);
  const [visibleModalAddList, setVisibleModalAddList] =
    useState<boolean>(false);
  const [visibleModalDeleteList, setVisibleModalDeleteList] =
    useState<boolean>(false);

  const handleGetData = async () => {
    try {
      const lists = await getLists();
      setLists(lists);
    } catch {
      Alert.alert("Erro", "Falha ao buscar listas");
    }
  };

  const handleCreateList = async (form: AddListSchema) => {
    try {
      await createList({
        name: form.name,
        description: form.description || null,
      });
      setVisibleModalAddList(false);
      reset();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao criar lista");
    } finally {
      await handleGetData();
    }
  };

  const navigateToDetails = (params: ListDetailsPageParams) => {
    router.push({
      pathname: "/listDetails",
      params,
    });
  };

  const handleSelecList = (list: IListDatabase) => {
    setListSelected(list);
    setVisibleModalDeleteList(true);
  };

  const handleDeleteList = async () => {
    if (!listSelected)
      return Alert.alert("Alerta", "Não foi possivel selecionar a lista");
    try {
      await deleteList(listSelected.cdList);
      await handleGetData();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao deletar lista");
    } finally {
      setVisibleModalDeleteList(false);
    }
  };

  return {
    handleGetData,
    lists,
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
  };
}
