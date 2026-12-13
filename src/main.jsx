import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { LanguagePreferenceProvider } from "./context/LanguagePreferenceContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
        <LanguagePreferenceProvider>
        <App />
        </LanguagePreferenceProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
