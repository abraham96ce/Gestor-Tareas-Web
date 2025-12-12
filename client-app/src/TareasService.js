// ============================================================================
// TareasService.js
// Servicio encargado de comunicar el frontend con el backend ASP.NET Core.
//
// Contiene todas las operaciones disponibles para trabajar con tareas:
// - obtener todas
// - agregar
// - eliminar
// - completar
// - editar
//
// Todas las funciones usan fetch() y devuelven datos en formato JSON.
// ============================================================================

// URL base de la API de tareas
const API_URL = "/api/tareas";

export const TareasService = {

  // ---------------------------------------------------------------------------
  // obtenerTodas()
  // Hace una solicitud GET para obtener la lista completa de tareas.
  // Retorna el JSON con todas las tareas almacenadas.
  // ---------------------------------------------------------------------------
  async obtenerTodas() {
    const res = await fetch(API_URL);
    return res.json();
  },

  // ---------------------------------------------------------------------------
  // agregar(tarea)
  // Envía una nueva tarea al backend mediante POST.
  // - tarea: { titulo, descripcion }
  // Retorna la tarea creada por el backend (incluye ID asignado).
  // ---------------------------------------------------------------------------
  async agregar(tarea) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tarea),
    });
    return res.json();
  },

  // ---------------------------------------------------------------------------
  // eliminar(id)
  // Realiza una solicitud DELETE a /api/tareas/{id}
  // No retorna contenido; el backend responde con 200 si se eliminó correctamente.
  // ---------------------------------------------------------------------------
  async eliminar(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  },

  // ---------------------------------------------------------------------------
  // completar(id)
  // Marca una tarea como completada mediante un PUT a:
  //     /api/tareas/{id}/completar
  // ---------------------------------------------------------------------------
  async completar(id) {
    await fetch(`${API_URL}/${id}/completar`, { method: "PUT" });
  },

  // ---------------------------------------------------------------------------
  // editar(id, datos)
  // Modifica una tarea existente mediante PUT a:
  //     /api/tareas/{id}
  //
  // datos debe incluir al menos:
  //   { titulo, descripcion, completada }
  //
  // Retorna true si el backend devuelve un estado OK.
  // ---------------------------------------------------------------------------
  async editar(id, datos) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });

    return res.ok;
  }

};
