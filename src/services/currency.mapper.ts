import { ExchangeRateApiResponse, ExchangeRate } from "./types";

export function toExchangeRate(
  data: ExchangeRateApiResponse,
  from: string,
  to: string,
  amount: number
): ExchangeRate {
  const rate = data.conversion_rates[to];
  const convertedValue = parseFloat((amount * rate).toFixed(2));

  return { from, to, rate, convertedValue };
}
