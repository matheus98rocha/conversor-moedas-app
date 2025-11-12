import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Header } from "@/components/Header";
import { Input } from "@/components/Input";
import ResultCard from "@/components/ResultCard";
import { currencies } from "@/constants/currencies";
import { genericStyles } from "@/styles/genericStyles.styles";
import styles from "App.styles";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useMemo, useRef } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useExchangeRate } from "./useExchangeRate";

export default function Home() {
  const [selectFromCurrency, setSelectFromCurrency] = React.useState("USD");
  const [selectToCurrency, setSelectToCurrency] = React.useState("BRL");
  const [value, setValue] = React.useState("");

  const scrollViewRef = useRef<ScrollView>(null);

  const { mutate, data, isPending, isError } = useExchangeRate();

  const handleSwapCurrencies = useCallback(() => {
    setSelectFromCurrency((prevFrom) => {
      const prevTo = selectToCurrency;
      setSelectToCurrency(prevFrom);
      return prevTo;
    });
  }, [selectToCurrency]);

  const handleSelectCurrency = useCallback(
    (type: "from" | "to", currencyCode: string) => {
      if (type === "from") {
        setSelectFromCurrency((prev) =>
          prev === currencyCode ? "" : currencyCode
        );
      } else {
        setSelectToCurrency((prev) =>
          prev === currencyCode ? "" : currencyCode
        );
      }
    },
    []
  );

  const isNoValuesSelected = useMemo(() => {
    return !selectFromCurrency || !selectToCurrency;
  }, [selectFromCurrency, selectToCurrency]);

  const isConvertButtonDisabled = useMemo(() => {
    return !selectFromCurrency || !selectToCurrency || value.length === 0;
  }, [selectFromCurrency, selectToCurrency, value]);

  const handleConvert = useCallback(() => {
    mutate(
      {
        from: selectFromCurrency,
        to: selectToCurrency,
        amount: Number(value),
      },
      {
        onSuccess: () => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        },
      }
    );
  }, [mutate, selectFromCurrency, selectToCurrency, value]);

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          ref={scrollViewRef}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollView}
        >
          <View style={styles.content}>
            <Header
              title="Conversor de moedas"
              subTitle="Converta valores entre diferentes moedas"
            />

            <Card accessibilityRole="header">
              <Text style={genericStyles.label}>De</Text>
              <View style={styles.currencyGrid}>
                {currencies.map((currency) => (
                  <Button
                    key={currency.code}
                    title={currency.code}
                    onPress={() => handleSelectCurrency("from", currency.code)}
                    accessibilityLabel="Botão para selecionar a moeda de origem"
                    variant="primary"
                    selected={selectFromCurrency === currency.code}
                  />
                ))}
              </View>

              <Input
                label={`Valor em ${selectFromCurrency}:`}
                placeholder="0.00"
                keyboardType="numeric"
                value={value}
                onChangeText={setValue}
                accessibilityLabel="Campo para inserir o valor a ser convertido"
              />

              <View style={styles.buttonSwapContainer}>
                <Button
                  title="↑↓"
                  fontStyles={{
                    fontSize: 24,
                    fontWeight: "600",
                  }}
                  onPress={handleSwapCurrencies}
                  accessibilityLabel="Botão para realizar a troca de moedas"
                  variant="tertiary"
                  disabled={isNoValuesSelected}
                />
              </View>

              <Text style={genericStyles.label}>Para:</Text>
              <View style={styles.currencyGrid}>
                {currencies.map((currency) => (
                  <Button
                    key={currency.code}
                    title={currency.code}
                    onPress={() => handleSelectCurrency("to", currency.code)}
                    accessibilityLabel="Botão para selecionar a moeda convertida"
                    variant="primary"
                    selected={selectToCurrency === currency.code}
                  />
                ))}
              </View>
            </Card>

            <Button
              title="Converter"
              onPress={handleConvert}
              accessibilityLabel="Botão para iniciar a conversão de moedas"
              variant="secondary"
              disabled={isConvertButtonDisabled}
              containerStyle={{
                paddingVertical: 16,
                paddingHorizontal: 24,
                borderRadius: 12,
                marginBottom: 24,
              }}
              isLoading={isPending}
            />

            {isError && (
              <Text style={{ color: "red", textAlign: "center" }}>
                Erro ao buscar taxa de câmbio.
              </Text>
            )}

            {data && (
              <ResultCard
                selectedToCurrency={selectToCurrency}
                result={data.convertedValue.toString()}
              />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
