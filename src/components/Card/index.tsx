import React from "react";
import { View, ViewProps, AccessibilityRole, Text } from "react-native";
import { cardStyles } from "./styles";
import { CardProps } from "./types";

export function Card({
  children,
  accessibilityRole = "summary",
  accessibilityLabel,
  title,
  ...props
}: CardProps) {
  return (
    <View
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      {...props}
      style={cardStyles.card}
    >
      <Text style={cardStyles.cardTitle}>{title}</Text>
      <View>{children}</View>
    </View>
  );
}
