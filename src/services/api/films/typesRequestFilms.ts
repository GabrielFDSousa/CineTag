import { IPaginatedRoute } from "@/services/api/types";

export interface IGetFilmsByNameParams extends IPaginatedRoute {
  filmName: string;
}
