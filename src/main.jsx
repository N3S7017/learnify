import AccountGate from "./pages/account/Account.jsx";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { LanguagePreferenceProvider } from "./context/LanguagePreferenceContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AccountGate>
        <LanguagePreferenceProvider>
        <App />
        </LanguagePreferenceProvider>
      </AccountGate>
    </BrowserRouter>
  </React.StrictMode>,
);
