/**
 * postcss.config.js
 * -----------------------------------------------------------------------------
 * Archivo de configuración de PostCSS.
 *
 * PostCSS es una herramienta que permite procesar CSS antes de enviarlo a
 * producción. Se usa principalmente para:
 *
 *   ✔ Integrar TailwindCSS
 *   ✔ Añadir Autoprefixer (agrega prefijos CSS para compatibilidad con navegadores)
 *
 * Este archivo lo utiliza Vite automáticamente al compilar el proyecto.
 * -----------------------------------------------------------------------------
 */

export default {
  plugins: {
    // -------------------------------------------------------------------------
    // TAILWIND CSS
    // -------------------------------------------------------------------------
    // Carga el motor principal de Tailwind, encargado de generar utilidades,
    // aplicar la configuración definida en tailwind.config.js y procesar
    // las clases utilizadas en tu aplicación.
    tailwindcss: {},

    // -------------------------------------------------------------------------
    // AUTOPREFIXER
    // -------------------------------------------------------------------------
    // Añade automáticamente prefijos como -webkit- o -moz- para asegurar que
    // tu CSS funcione correctamente en todos los navegadores.
    autoprefixer: {},
  },
};
