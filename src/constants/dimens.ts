import { Dimensions } from "react-native";

const { height, width } = Dimensions.get("window");
const dimens = {
  //Fonts
  fontSmall: 11,
  fontSize: 14,
  fontSizeLabels: 18,
  fontSizeTitle: 22,
  //Borders
  borderSmall: 8,
  borderRadios: 16,
  borderRadiosMedium: 24,
  borderRadiosLarge: 32,
  borderWidth: 1,
  borderWidthMedium: 2,
  //Icons
  iconSizeSmall: 16,
  iconSize: 24,
  iconSizeMedium: 36,
  iconSizeLarge: 42,
  iconSizeExtraLarge: 50,
  iconSizeGiant: 76,
  //Margins/Paddins
  spaceMin: 4,
  spaceSmall: 8,
  spaceSize: 12,
  spaceMedium: 16,
  spaceLarge: 24,
  spaceExtraLarge: 36,
  //Buttons
  buttonSmall: 42,
  buttonHeight: 56,
  buttonMedium: 72,
  //screen
  screenWidth: width,
  screenHeight: height,
  //cards
  cardHorizontalWidth: width * 0.3,
  cardHorizontalHeight: width * 0.3 * 1.5,
  cardVertitalWidth: width * 0.4,
  cardVertitalHeight: width * 0.4 * 1.5,
  bannerWidth: width,
  bannerHeight: width * (9 / 16),
};

export default dimens;
