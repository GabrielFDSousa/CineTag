export interface IListDatabase {
  cdList: number;
  name: string;
  description: string;
}

//Parametros
export interface ICreateListParams {
  name: string;
  description: string | null;
}
