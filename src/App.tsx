import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import PublicHolidays from "./components/PublicHolidays.tsx";

const queryClient = new QueryClient();

function App() {
  return (
    <div className="container">
      <QueryClientProvider client={queryClient}>
        <PublicHolidays />
      </QueryClientProvider>
    </div>
  );
}

export default App;
