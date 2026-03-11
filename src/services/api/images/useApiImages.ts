export default function useApiImage() {
  const apiKey = "68d2922e3973221ff52e5f8daed592f6";
  const apiUrlImages = "https://image.tmdb.org/t/p";

  function assembleUrlImageW200(imagePath: string) {
    return `${apiUrlImages}/w200${imagePath}?api_key=${apiKey}`;
  }

  function assembleUrlImageW300(imagePath: string) {
    return `${apiUrlImages}/w300${imagePath}?api_key=${apiKey}`;
  }

  function assembleUrlImageW500(imagePath: string) {
    return `${apiUrlImages}/w500${imagePath}?api_key=${apiKey}`;
  }

  return {
    assembleUrlImageW200,
    assembleUrlImageW300,
    assembleUrlImageW500,
  };
}
