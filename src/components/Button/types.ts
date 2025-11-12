import {
  AccessibilityRole,
  PressableProps,
  StyleProp,
  TextStyle,
  ViewStyle,
} from "react-native";

export interface ButtonProps extends Omit<PressableProps, "onPress"> {
  onPress: () => void;
  title: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  disabled?: boolean;
  accessibilityRole?: AccessibilityRole;
  variant?: "primary" | "secondary" | "tertiary";
  selected?: boolean;
  fontStyles?: TextStyle;
  containerStyle?: StyleProp<ViewStyle>;
  isLoading?: boolean;
}
