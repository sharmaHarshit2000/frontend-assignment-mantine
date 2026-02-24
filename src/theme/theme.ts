import { createTheme } from "@mantine/core";

export const theme = createTheme({
  fontFamily: "Montserrat, sans-serif",
  primaryColor: "brand",

  colors: {
    // primary = #96BB7C
    brand: [
      "#f3f7f0",
      "#e7efdf",
      "#d6e4c7",
      "#c3d8ae",
      "#b2cf99",
      "#a2c784",
      "#96BB7C",
      "#7ea55f",
      "#678f47",
      "#4f7a2f",
    ],
  },

  other: {
    textPrimary: "#252B42",
    textSecondary: "#737373",
    bgLight: "#FFF2F3",
    bgGray: "#FAFAFA",
    white: "#FFFFFF",
    danger: "#E74040",
    border: "#E6E6E6",
    inputBg: "#F9F9F9",
  },
});