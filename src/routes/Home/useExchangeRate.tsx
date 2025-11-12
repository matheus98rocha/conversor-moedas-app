import { useMutation } from "@tanstack/react-query";
import { fetchExchangeRateService } from "@/services/currency.service";
import { ExchangeRate } from "@/services/types";

export function useExchangeRate() {
  const mutation = useMutation<
    ExchangeRate,
    Error,
    { from: string; to: string; amount: number }
  >({
    mutationKey: ["exchange-rate"],
    mutationFn: ({ from, to, amount }) =>
      fetchExchangeRateService({ fromCurrency: from, toCurrency: to, amount }),
    retry: 2,
  });

  return mutation;
}
