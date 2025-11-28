import { ListDetailsPageParams } from "./types";

export default function useListDetails() {
  const handleGetData = async (params: ListDetailsPageParams) => {
    console.log(params);
  };

  return {
    handleGetData,
  };
}
