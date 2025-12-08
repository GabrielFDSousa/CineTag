import { useSQLiteContext } from "expo-sqlite";
import {
  AddTitleParams,
  IExistsTitleInListParams,
  IGetTitlesByListAndTypeParams,
  ITitleDatabase,
} from "./types";

export default function useTitlesDatabase() {
  const database = useSQLiteContext();

  async function addTitle(title: AddTitleParams) {
    const statement = await database.prepareAsync(
      `INSERT INTO TITLES(
          id,
          nmTitle,
          poster_path,
          type,
          cdList
        )
        VALUES(
          $id,
          $nmTitle,
          $poster_path,
          $type,
          $cdList
        );`
    );
    try {
      await database.withTransactionAsync(async () => {
        await statement.executeAsync({
          $id: title.id,
          $nmTitle: title.nmTitle,
          $poster_path: title.poster_path,
          $type: title.type,
          $cdList: title.cdList,
        });
      });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function deleteTitle(cdTitle: number) {
    try {
      await database.execAsync(`
        DELETE 
        FROM TITLES
        WHERE cdTitle = ${cdTitle};
      `);
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function getTitlesByListAndType({
    cdList,
    type,
  }: IGetTitlesByListAndTypeParams) {
    try {
      const titles = await database.getAllAsync<ITitleDatabase>(
        `
        SELECT *
        FROM TITLES
        WHERE cdList = ?
        AND (? IS NULL OR type = ?)
        ORDER BY nmTitle;
      `,
        [cdList, type, type]
      );

      return titles;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async function existsTitleInList({
    id,
    cdList,
    type,
  }: IExistsTitleInListParams) {
    try {
      const title = await database.getFirstAsync<ITitleDatabase>(
        `SELECT *
        FROM TITLES
        WHERE id = ?
        AND cdList = ?
        AND type = ?`,
        [id, cdList, type]
      );

      return title ? true : false;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  return {
    addTitle,
    deleteTitle,
    getTitlesByListAndType,
    existsTitleInList,
  };
}
