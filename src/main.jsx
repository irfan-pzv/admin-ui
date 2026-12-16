import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import App from "./App.jsx";
import { ThemeContextProvider } from "./context/themeContext.jsx";
// import PageDashboard from "./latihan/pages/PageDashboard.jsx";
// import Parent from "./latihan/Parent.jsx";
// import { CounterContextProvider } from "./context/counterContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <PageDashboard /> */}
    <ThemeContextProvider>
      <App />
    </ThemeContextProvider>
    {/* <CounterContextProvider>
      <Parent />
    </CounterContextProvider> */}
  </StrictMode>,
);
