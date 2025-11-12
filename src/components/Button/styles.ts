import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

const buttonStyles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: colors.cardBackground,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: colors.text,
    fontWeight: "500",
  },
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  tertiary: {
    backgroundColor: colors.inputBackground,
  },
  disabled: {
    backgroundColor: colors.disabled,
  },
  selected: {
    borderWidth: 1,
    borderColor: colors.accent,
  },
});

export default buttonStyles;
