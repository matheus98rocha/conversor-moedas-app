export interface ExchangeRateApiResponse {
  result: string;
  base_code: string;
  conversion_rates: Record<string, number>;
}

export interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
  convertedValue: number;
}

export interface FetchExchangeRateParams {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
}
