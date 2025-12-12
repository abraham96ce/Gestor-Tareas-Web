// -----------------------------------------------------------------------------
// GestorTareasService.cs
// -----------------------------------------------------------------------------
// Servicio principal encargado de administrar el ciclo de vida de las tareas.
//
// Este servicio funciona como "capa lógica" entre los controladores y el
// almacenamiento en archivo. Maneja:
//
//   ✔ Carga y guardado de tareas en tareas.json
//   ✔ Generación incremental de IDs
//   ✔ Operaciones CRUD (crear, leer, actualizar y eliminar)
//   ✔ Marcar tareas como completadas
//   ✔ (ANTES) Métodos de ordenamiento (ID, Título, Estado)
//      → Ahora deshabilitados porque el frontend realiza todo el ordenamiento.
//
// Debido a que el servicio se registra como Singleton en Program.cs, toda la
// aplicación comparte la misma instancia mientras está en ejecución.
// -----------------------------------------------------------------------------

using System.Text.Json;
using GestorTareasWeb.Models;
using System.Linq;

namespace GestorTareasWeb.Services {
    public class GestorTareasService {

        // Archivo donde se almacenan todas las tareas en formato JSON
        private const string ArchivoTareas = "tareas.json";

        // Lista de tareas mantenida en memoria
        private List<Tarea> _tareas;

        // Contador para asignar IDs autoincrementales
        private int _contadorId;

        // ---------------------------------------------------------------------
        // CONSTRUCTOR
        // ---------------------------------------------------------------------
        // Al inicializar:
        //   1. Carga las tareas desde tareas.json (si existe)
        //   2. Define el siguiente ID disponible según el mayor ID almacenado
        // ---------------------------------------------------------------------
        public GestorTareasService() {
            _tareas = CargarTareas();
            _contadorId = _tareas.Count == 0 ? 1 : _tareas.Max(t => t.Id) + 1;
        }

        // ================================
        // MÉTODOS PÚBLICOS — API PRINCIPAL
        // ================================

        /// <summary>
        /// Obtiene la lista completa de tareas.
        /// </summary>
        public IEnumerable<Tarea> ObtenerTodas() => _tareas;

        /// <summary>
        /// Agrega una nueva tarea asignando un ID autoincrementado.
        /// </summary>
        public Tarea Agregar(Tarea t) {
            t.Id = _contadorId++;
            _tareas.Add(t);
            GuardarTareas(_tareas);
            return t;
        }

        /// <summary>
        /// Elimina una tarea por su ID.
        /// </summary>
        public bool Eliminar(int id) {
            var tarea = _tareas.FirstOrDefault(x => x.Id == id);
            if (tarea == null) return false;

            _tareas.Remove(tarea);
            GuardarTareas(_tareas);
            return true;
        }

        /// <summary>
        /// Marca una tarea como completada.
        /// </summary>
        public bool Completar(int id) {
            var tarea = _tareas.FirstOrDefault(x => x.Id == id);
            if (tarea == null) return false;

            tarea.Completada = true;
            GuardarTareas(_tareas);
            return true;
        }

        // ---------------------------------------------------------------------
        // EDITAR (Actualizar tarea)
        // ---------------------------------------------------------------------
        /// <summary>
        /// Edita los campos de una tarea existente.
        /// Solo sobrescribe campos enviados con valores no vacíos.
        /// </summary>
        public bool Editar(int id, Tarea datos) {
            var tarea = _tareas.FirstOrDefault(t => t.Id == id);
            if (tarea == null) return false;

            if (!string.IsNullOrWhiteSpace(datos.Titulo))
                tarea.Titulo = datos.Titulo;

            if (!string.IsNullOrWhiteSpace(datos.Descripcion))
                tarea.Descripcion = datos.Descripcion;

            tarea.Completada = datos.Completada;

            GuardarTareas(_tareas);
            return true;
        }

        // ---------------------------------------------------------------------
        // ORDENAMIENTOS (DESHABILITADOS)
        // ---------------------------------------------------------------------
        // Estos métodos estaban diseñados para permitir que el backend devolviera
        // las tareas ya ordenadas por:
        //
        //   ✔ ID
        //   ✔ Título
        //   ✔ Estado (completadas primero)
        //
        // Sin embargo, ahora el frontend (React) es quien realiza el ordenamiento 
        // localmente con sort(), lo que vuelve innecesario mantener dos fuentes 
        // de lógica duplicada.
        //
        // Razones para deshabilitarlos:
        //
        //   ✔ Evitar inconsistencias entre backend y frontend
        //   ✔ Reducir sobrecarga en el backend
        //   ✔ Mantener un diseño más claro: backend = CRUD, frontend = vista + ordenamiento
        //
        // Se conservan solo como referencia histórica y para restaurarlos si 
        // en algún futuro se requiere ordenamiento desde el servidor.
        // ---------------------------------------------------------------------

        /*
        /// <summary>
        /// Ordena las tareas por ID ascendente.
        /// </summary>
        public IEnumerable<Tarea> OrdenarPorId() {
            return _tareas.OrderBy(t => t.Id);
        }

        /// <summary>
        /// Ordena las tareas alfabéticamente por título.
        /// </summary>
        public IEnumerable<Tarea> OrdenarPorTitulo() {
            return _tareas.OrderBy(t => t.Titulo, StringComparer.OrdinalIgnoreCase);
        }

        /// <summary>
        /// Ordena tareas colocando primero las completadas.
        /// </summary>
        public IEnumerable<Tarea> OrdenarPorEstado() {
            return _tareas.OrderByDescending(t => t.Completada);
        }
        */

        // ================================
        // MÉTODOS PRIVADOS — PERSISTENCIA
        // ================================

        /// <summary>
        /// Guarda la lista completa de tareas en tareas.json.
        /// </summary>
        private void GuardarTareas(List<Tarea> tareas) {
            string json = JsonSerializer.Serialize(tareas, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(ArchivoTareas, json);
        }

        /// <summary>
        /// Carga las tareas desde tareas.json si existe, o devuelve una lista vacía.
        /// </summary>
        private List<Tarea> CargarTareas() {
            if (!File.Exists(ArchivoTareas))
                return new List<Tarea>();

            string json = File.ReadAllText(ArchivoTareas);
            return JsonSerializer.Deserialize<List<Tarea>>(json) ?? new List<Tarea>();
        }
    }
}
