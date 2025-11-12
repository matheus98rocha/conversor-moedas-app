import { QueryClient, QueryCache, MutationCache } from "@tanstack/react-query";
import { ToastAndroid } from "react-native";

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      ToastAndroid.show(
        (error as Error)?.message || "Something went wrong while fetching data",
        ToastAndroid.SHORT
      );
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      ToastAndroid.show(
        (error as Error)?.message || "Something went wrong while updating data",
        ToastAndroid.SHORT
      );
    },
  }),
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default queryClient;
