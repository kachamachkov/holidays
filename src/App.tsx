import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import PublicHolidays from "./components/PublicHolidays.tsx";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient();

function App() {
  return (
    <div className="container">
      <QueryClientProvider client={queryClient}>
        <PublicHolidays />
        <ReactQueryDevtools />
      </QueryClientProvider>
    </div>
  );
}

export default App;
