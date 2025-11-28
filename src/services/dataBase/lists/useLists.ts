import { useSQLiteContext } from "expo-sqlite";
import { ICreateListParams, IListDatabase } from "./types";

export default function useListsDatabase() {
  const database = useSQLiteContext();

  async function createList({ name, description }: ICreateListParams) {
    const statement = await database.prepareAsync(
      `INSERT INTO LISTS(
          name,
          description
        )
        VALUES(
          $name,
          $description
        );`
    );
    try {
      await database.withTransactionAsync(async () => {
        await statement.executeAsync({
          $name: name,
          $description: description,
        });
      });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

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

  async function updateList(data: IListDatabase) {
    try {
      await database.execAsync(`
        UPDATE LISTS
        SET name = ${data.name},
        SET description = ${data.description}
        WHERE cdList = ${data.cdList}
      `);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  return {
    createList,
    getLists,
    deleteList,
    updateList,
  };
}
