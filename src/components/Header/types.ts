import { AccessibilityRole, ViewProps } from "react-native";

export interface HeaderProps extends ViewProps {
  title: string;
  subTitle?: string;
  accessibilityRole?: AccessibilityRole;
}
