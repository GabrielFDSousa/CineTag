import { TypeTitle } from "@/services/dataBase/types";

export interface ITitleDatabase {
  cdTitle: number;
  id: number;
  nmTitle: string;
  poster_path: string;
  type: TypeTitle;
  cdList: number;
}

//parametros
export type AddTitleParams = Omit<ITitleDatabase, "cdTitle">;

export interface IGetTitlesByListAndTypeParams {
  cdList: number;
  type: TypeTitle | null;
}

export interface IExistsTitleInListParams {
  cdList: number;
  id: number;
  type: TypeTitle;
}
