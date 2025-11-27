import { IPaginatedRoute } from "../types";

export interface IGetSerieByNameParams extends IPaginatedRoute {
  serieName: string;
}
