import { IListDatabase } from "@/services/dataBase/lists/types";
import useListsDatabase from "@/services/dataBase/lists/useLists";
import { useState } from "react";
import { Alert } from "react-native";

export default function useModalLists() {
  const { getLists } = useListsDatabase();
  const [lists, setLists] = useState<IListDatabase[]>([]);

  const handleGetData = async () => {
    try {
      const lists = await getLists();
      setLists(lists);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Falha ao buscar listas");
    }
  };

  return {
    handleGetData,
    lists,
  };
}
