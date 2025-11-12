import Home from "@/routes/Home";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./queyclient";

export default function Main() {
  return (
    <QueryClientProvider client={queryClient}>
      <Home />
    </QueryClientProvider>
  );
}
