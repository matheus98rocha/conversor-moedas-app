import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

const headerStyles = StyleSheet.create({
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 8,
  },
  subTitle: {
    color: colors.textSecondary,
    fontSize: 16,
  },
});

export default headerStyles;
