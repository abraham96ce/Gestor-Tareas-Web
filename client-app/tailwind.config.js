/**
 * tailwind.config.js
 * -----------------------------------------------------------------------------
 * Archivo de configuración principal de TailwindCSS.
 *
 * Aquí se define:
 *  - El modo oscuro (darkMode: "class")
 *  - Las rutas que Tailwind debe escanear para generar sus clases
 *  - Extensiones opcionales del tema
 *  - Plugins adicionales (si se usan)
 *
 * Tailwind procesa todos los archivos indicados en "content" y elimina las clases
 * no usadas para asegurar un CSS lo más pequeño posible.
 * -----------------------------------------------------------------------------
 */

/** @type {import('tailwindcss').Config} */
export default {
  // ---------------------------------------------------------------------------
  // MODO OSCURO
  // ---------------------------------------------------------------------------
  // La opción "class" significa que el modo oscuro se activa añadiendo
  // la clase "dark" a <html> o <body> (controlado desde React).
  darkMode: "class",

  // ---------------------------------------------------------------------------
  // ARCHIVOS QUE TAILWIND ANALIZARÁ EN BUSCA DE CLASES CSS
  // ---------------------------------------------------------------------------
  // Tailwind solo generará las clases usadas dentro de estos archivos.
  content: [
    "./index.html",                // HTML principal creado por Vite
    "./src/**/*.{js,ts,jsx,tsx}", // Todo el código React dentro de /src
  ],

  // ---------------------------------------------------------------------------
  // CONFIGURACIÓN DE TEMA
  // ---------------------------------------------------------------------------
  // Aquí se puede extender la paleta de colores, fuentes, animaciones, etc.
  theme: {
    extend: {
      // Se pueden añadir colores personalizados, por ejemplo:
      // colors: { marca: "#4A90E2" }
    },
  },

  // ---------------------------------------------------------------------------
  // PLUGINS
  // ---------------------------------------------------------------------------
  // Para usarse en formularios, tipografías o utilidades adicionales,
  // puedes agregarlas aquí. Ejemplo:
  // plugins: [require("@tailwindcss/forms")],
  plugins: [],
};
