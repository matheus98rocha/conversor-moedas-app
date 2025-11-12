import { AccessibilityRole, ViewProps } from "react-native";

export interface CardProps extends ViewProps {
  children: React.ReactNode;
  accessibilityRole?: AccessibilityRole;
  title?: string;
}
