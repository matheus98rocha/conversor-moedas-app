import React from "react";
import { Pressable, Text, ActivityIndicator } from "react-native";
import { ButtonProps } from "./types";
import buttonStyles from "./styles";

export function Button({
  onPress,
  title,
  accessibilityLabel,
  accessibilityHint,
  disabled = false,
  selected = false,
  accessibilityRole = "button",
  variant = "primary",
  fontStyles,
  containerStyle,
  isLoading = false,
  ...props
}: ButtonProps) {
  const isButtonDisabled = disabled || isLoading;

  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityRole={accessibilityRole}
      accessibilityState={{ disabled: isButtonDisabled, selected }}
      disabled={isButtonDisabled}
      {...props}
      style={({ pressed }) => [
        buttonStyles.container,
        containerStyle,
        buttonStyles[variant],
        isButtonDisabled && buttonStyles.disabled,
        selected && buttonStyles.selected,
        pressed && !isButtonDisabled && { opacity: 0.8 },
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color="#fff" size="small" />
      ) : (
        <Text style={[buttonStyles.text, fontStyles]}>{title}</Text>
      )}
    </Pressable>
  );
}
