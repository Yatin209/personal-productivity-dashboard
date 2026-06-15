import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { ThemeProvider, useTheme } from "./context/ThemeContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Greeting from "./modules/Greeting/Greeting";
import Calculator from "./modules/Calculator/Calculator";
import MortgageCalculator from "./modules/Mortgage/MortgageCalculator";
import Todo from "./modules/Todo/Todo";

function AppRoutes() {
  const { theme } = useTheme();

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/greeting" element={<Greeting />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/mortgage" element={<MortgageCalculator />} />
          <Route path="/todo" element={<Todo />} />
        </Routes>
      </Layout>
      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        theme={theme}
        toastClassName="ppd-toast"
      />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
