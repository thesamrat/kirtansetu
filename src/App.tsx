import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import KirtanSetu from "./pages/KirtanSetu";
import Auth from "./pages/Auth";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <Toaster richColors position="top-center" />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<KirtanSetu />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="*" element={<KirtanSetu />} />
      </Routes>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
