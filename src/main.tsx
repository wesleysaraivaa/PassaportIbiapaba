import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/index.css";

if (import.meta.env.DEV) {
  const paleta = new URLSearchParams(window.location.search).get("paleta");
  if (paleta === "verde" || paleta === "azul") {
    document.documentElement.dataset.paleta = paleta;
  }
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemento #root não encontrado no index.html");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
