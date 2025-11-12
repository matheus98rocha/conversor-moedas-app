import React from "react";
import { View, Text } from "react-native";
import { HeaderProps } from "./types";
import headerStyles from "./styles";

export function Header({
  title,
  subTitle,
  accessibilityRole = "header",
  accessibilityLabel,
  ...props
}: HeaderProps) {
  return (
    <View
      style={headerStyles.header}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel ?? title}
      {...props}
    >
      <Text accessibilityRole="header" style={headerStyles.title}>
        {title}
      </Text>
      {subTitle ? <Text style={headerStyles.subTitle}>{subTitle}</Text> : null}
    </View>
  );
}
