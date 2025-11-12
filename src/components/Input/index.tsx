import React from "react";
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  AccessibilityRole,
} from "react-native";
import { inputStyles } from "./styles";
import { colors } from "@/styles/colors";

export interface InputProps extends TextInputProps {
  label: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export function Input({
  label,
  accessibilityRole = "text",
  accessibilityLabel,
  accessibilityHint,
  keyboardType,
  value,
  onChangeText,
  ...props
}: InputProps) {
  const handleChangeText = (text: string) => {
    let newValue = text;

    // Apply automatic sanitization depending on keyboardType
    if (keyboardType === "numeric" || keyboardType === "number-pad") {
      newValue = text.replace(/[^0-9]/g, "");
    }

    if (keyboardType === "decimal-pad") {
      newValue = text.replace(/[^0-9.,]/g, "");
    }

    onChangeText?.(newValue);
  };

  return (
    <View
      style={inputStyles.container}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
    >
      <Text
        style={inputStyles.label}
        accessibilityRole="header"
        accessibilityLabel={`${label} label`}
      >
        {label}
      </Text>

      <TextInput
        style={inputStyles.input}
        value={value}
        onChangeText={handleChangeText}
        keyboardType={keyboardType}
        accessibilityRole={accessibilityRole}
        accessibilityLabel={label}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: props.editable === false }}
        placeholderTextColor={colors.textSecondary}
        {...props}
      />
    </View>
  );
}
