// ============================================================================
// index.jsx
// Punto de entrada principal del frontend en React.
//
// Este archivo monta el componente raíz <App /> dentro del elemento <div id="root">
// que existe en index.html. También importa los estilos globales generados por
// Tailwind (index.css).
// ============================================================================

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // Estilos globales (Tailwind + clases personalizadas)

// ---------------------------------------------------------------------------
// ReactDOM.createRoot()
// Inicializa la aplicación React utilizando el nuevo modo concurrente.
// Busca el elemento con id="root" en el DOM y renderiza el componente <App />.
// ---------------------------------------------------------------------------
ReactDOM.createRoot(document.getElementById("root")).render(
  // Puedes envolver <App /> en <React.StrictMode> si quieres activar
  // verificaciones adicionales de React en desarrollo.
  // <React.StrictMode>
  <App />
  // </React.StrictMode>
);
