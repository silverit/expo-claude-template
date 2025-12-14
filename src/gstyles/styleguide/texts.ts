import { colors } from "./colors";
import { opacity } from "gstyles/utils";
export interface IFonts {
  bold: object;
  semibold: object;
  medium: object;
  regular: object;
  light: object;
  uppercase: object;
  capitalize: object;
  italic: object;
}
export const listFontFace = {
  regular: "Roboto-Regular",
  medium: "Roboto-Medium",
  semibold: "Roboto-Bold",
};
export const fonts = {
  bold: {
    fontWeight: "700",
  },
  semibold: {
    fontWeight: "600",
  },
  medium: {
    fontWeight: "500",
  },
  regular: {
    fontWeight: "400",
  },
  light: {
    fontWeight: "300",
  },

  uppercase: { textTransform: "uppercase" },
  capitalize: { textTransform: "capitalize" },
  italic: {
    fontStyle: "italic",
  },
};
export interface ITexts {
  h1: object;
  h2: object;
  center: object;
  left: object;
  right: object;
  justify: object;
  [key: string]: any;
}
export const texts: ITexts = {
  default: {
    fontSize: 16,
    // lineHeight: 22,
    color: colors.black01,
  },
  h1: {
    fontSize: 32,
  },
  h2: {
    fontSize: 28,
  },
  h3: {
    fontSize: 24,
  },
  h4: {
    fontSize: 20,
    lineHeight: 26,
  },

  center: {
    textAlign: "center",
  },
  verticalCenter: {
    textVerticalCenter: "center",
  },
  left: {
    textAlign: "left",
  },
  right: {
    textAlign: "right",
  },
  justify: {
    textAlign: "justify",
  },
  // formik
  labelInput: {
    fontSize: 12,
    lineHeight: 16,
    color: "#3d3736",

    marginBottom: 8,
  },
  textInputField: {
    fontSize: 14,
    // lineHeight: 20,
    paddingVertical: 0,
    // lineHeight: "auto",
  },
  textSelectInput: {
    color: colors.black,
    fontSize: 14,
    // lineHeight: 14 * 1.5,
  },
  labelSliderPoint: {
    fontSize: 12,
    lineHeight: 16,
    color: opacity(colors.black01, 80),
    letterSpacing: 0.15,
  },
  textButton: {
    ...fonts.semibold,
    textAlign: "center",
    fontSize: 16,
    lineHeight: 18,
  },
  point: {
    fontSize: 15,
    ...fonts.bold,
  },
  tabBarLabel: {
    fontSize: 12,
    lineHeight: 16,
  },
  headerWelcomeLabel: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.15,
  },
  categoryLabel: {
    fontSize: 12,
    lineHeight: 16,
    textAlign: "center",
  },
  sectionTitle: { fontSize: 16 },
  sectionDescription: {
    fontSize: 14,
  },
  cardTitle: {
    lineHeight: 18,
  },
  cardPersonalTitle: {
    lineHeight: 18,
    textAlign: "center",
  },
  cardName: {
    fontSize: 12,
    lineHeight: 16,
    color: opacity(colors.black01, 70),
  },

  cardPrice: {
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.price,
  },
  cardOriginalPrice: {
    fontSize: 10,
    lineHeight: 12,
    textDecorationLine: "line-through",
    textDecorationStyle: "solid",
    color: opacity(colors.black01, 70),
  },
  cardVoucherLabel: {
    fontSize: 12,
    lineHeight: 16,
  },
  textLabelSearch: {
    fontSize: 14,
  },
  // shop
  textLayoutLabel: {
    fontSize: 12,
    lineHeight: 16,
    textTransform: "uppercase",
  },
  textShopCategory: {
    fontSize: 12,
    lineHeight: 22,
    textTransform: "uppercase",
  },
  textShopName: {
    fontSize: 20,
    // lineHeight: 26,
  },
  textDetailFacility: {
    fontSize: 14,
    lineHeight: 22,
  },
  textAddressBrand: {
    fontSize: 14,
    lineHeight: 18,
  },
  // Review
  textReview: {
    fontSize: 14,
    lineHeight: 18,
    color: opacity(colors.black01, 70),
  },
  labelOption: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.black07,
  },
  // Booking
  labelDate: {
    fontSize: 14,
    lineHeight: 22,
    color: opacity(colors.black01, 80),
  },
  labelDateShort: {
    fontSize: 16,
    lineHeight: 22,
  },
  textError: {
    fontSize: 14,
    color: "#ff4c4c",
  },
  "4xl": {
    fontSize: 36,
  },
  "3xl": {
    fontSize: 30,
  },
  "2xl": {
    fontSize: 24,
  },
  xl: {
    fontSize: 20,
  },
  lg: {
    fontSize: 18,
  },
  base: {
    fontSize: 16,
  },
  sm: {
    fontSize: 14,
  },
  xs: {
    fontSize: 12,
  },
};
