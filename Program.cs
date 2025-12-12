// -----------------------------------------------------------------------------
// Program.cs
// -----------------------------------------------------------------------------
// Archivo de inicio de la aplicación ASP.NET Core.
// Configura servicios, middlewares, controladores y la integración con el
// frontend construido con React + Vite.
//
// Este archivo crea y arranca el servidor backend, además de servir el
// frontend compilado dentro de wwwroot.
// -----------------------------------------------------------------------------

using GestorTareasWeb.Services;

var builder = WebApplication.CreateBuilder(args);

// -----------------------------------------------------------------------------
// REGISTRO DE SERVICIOS
// -----------------------------------------------------------------------------

// Servicio de gestión de tareas como Singleton
// - Se mantiene una única instancia durante toda la vida de la app
builder.Services.AddSingleton<GestorTareasService>();

// Habilitamos controladores (API REST)
builder.Services.AddControllers();

var app = builder.Build();

// -----------------------------------------------------------------------------
// MIDDLEWARES PARA SERVIR EL FRONTEND (React + Vite)
// -----------------------------------------------------------------------------

// Servir index.html automáticamente si se accede a la raíz
app.UseDefaultFiles();

// Servir archivos estáticos (JS, CSS, imágenes, etc.)
// Vite genera el frontend dentro de wwwroot al compilar
app.UseStaticFiles();

// -----------------------------------------------------------------------------
// MAPEO DE CONTROLADORES (API)
// -----------------------------------------------------------------------------
app.MapControllers();

// -----------------------------------------------------------------------------
// FALLBACK: cualquier ruta que no sea API → cargar index.html
// Esto permite que React maneje el enrutado del lado del cliente
// -----------------------------------------------------------------------------
app.MapFallbackToFile("index.html");

// -----------------------------------------------------------------------------
// INICIA LA APLICACIÓN
// -----------------------------------------------------------------------------
app.Run();
