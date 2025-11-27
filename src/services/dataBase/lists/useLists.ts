import { useSQLiteContext } from "expo-sqlite";
import { IListDatabase } from "./types";

export default function useListsDatabase() {
  const database = useSQLiteContext();

  async function getLists() {
    try {
      const lists = await database.getAllAsync<IListDatabase>(`
        SELECT *
        FROM LISTS
        ORDER BY name
      `);

      return lists;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function deleteList(cdList: number) {
    try {
      await database.execAsync(`
        DELETE 
        FROM LISTS
        WHERE cdList = ${cdList}
      `);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  return {
    getLists,
    deleteList,
  };
}
