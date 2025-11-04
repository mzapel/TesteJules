import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import FutureTransactionsPage from "./pages/FutureTransactionsPage";
import ContractsPage from "./pages/ContractsPage";
import ProductsToWithdrawPage from "./pages/ProductsToWithdrawPage";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/future-transactions" element={<FutureTransactionsPage />} />
          <Route path="/contracts" element={<ContractsPage />} />
          <Route path="/products-to-withdraw" element={<ProductsToWithdrawPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
