import { endpoints } from "./endpoints";
import { toExchangeRate } from "./currency.mapper";
import {
  ExchangeRate,
  ExchangeRateApiResponse,
  FetchExchangeRateParams,
} from "./types";
import api from "./client";

export async function fetchExchangeRateService({
  fromCurrency,
  toCurrency,
  amount,
}: FetchExchangeRateParams): Promise<ExchangeRate> {
  const response = await api.get<ExchangeRateApiResponse>(
    endpoints.exchangeRate(fromCurrency)
  );
  return toExchangeRate(response.data, fromCurrency, toCurrency, amount);
}
