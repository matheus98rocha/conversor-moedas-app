import React from "react";
import { Card } from "../Card";
import { currencies } from "@/constants/currencies";
import { Text } from "react-native";
import { resultCardStyles } from "./styles";

function ResultCard({
  selectedToCurrency,
  result,
}: {
  selectedToCurrency: string;
  result: string;
}) {
  const formatSymbol =
    currencies.find((currency) => currency.code === selectedToCurrency)
      ?.symbol || "";

  return (
    <Card title={"Conversão:"} accessibilityRole="summary">
      <Text style={resultCardStyles.result}>
        {formatSymbol} {result}
      </Text>
    </Card>
  );
}

export default ResultCard;
