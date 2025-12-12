using Microsoft.AspNetCore.Mvc;
using GestorTareasWeb.Services;
using GestorTareasWeb.Models;

namespace GestorTareasWeb.Controllers
{
    [ApiController]
    [Route("api/tareas")]
    public class TareasController : ControllerBase
    {
        private readonly GestorTareasService _servicio;

        public TareasController(GestorTareasService servicio)
        {
            _servicio = servicio;
        }

        // -------------------------------------------------------------
        // GET: api/tareas
        // Obtiene todas las tareas
        // -------------------------------------------------------------
        [HttpGet]
        public IActionResult Get() => Ok(_servicio.ObtenerTodas());

        // -------------------------------------------------------------
        // POST: api/tareas
        // Agrega una nueva tarea
        // -------------------------------------------------------------
        [HttpPost]
        public IActionResult Post([FromBody] Tarea t)
            => Ok(_servicio.Agregar(t));

        // -------------------------------------------------------------
        // DELETE: api/tareas/{id}
        // Elimina una tarea por ID
        // -------------------------------------------------------------
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
            => _servicio.Eliminar(id) ? Ok() : NotFound();

        // -------------------------------------------------------------
        // PUT: api/tareas/{id}/completar
        // Marca una tarea como completada
        // -------------------------------------------------------------
        [HttpPut("{id}/completar")]
        public IActionResult Completar(int id)
            => _servicio.Completar(id) ? Ok() : NotFound();

        // -------------------------------------------------------------
        // PUT: api/tareas/{id}
        // Edita una tarea existente
        // -------------------------------------------------------------
        [HttpPut("{id}")]
        public IActionResult Editar(int id, [FromBody] Tarea datos)
            => _servicio.Editar(id, datos) ? Ok() : NotFound();

        // -------------------------------------------------------------
        // GET: api/tareas/ordenar/id
        // Ordena por ID
        // -------------------------------------------------------------
        [HttpGet("ordenar/id")]
        public IActionResult OrdenarPorId()
            => Ok(_servicio.OrdenarPorId());

        // -------------------------------------------------------------
        // GET: api/tareas/ordenar/titulo
        // Ordena por título A–Z
        // -------------------------------------------------------------
        [HttpGet("ordenar/titulo")]
        public IActionResult OrdenarPorTitulo()
            => Ok(_servicio.OrdenarPorTitulo());

        // -------------------------------------------------------------
        // GET: api/tareas/ordenar/estado
        // Ordena completadas primero
        // -------------------------------------------------------------
        [HttpGet("ordenar/estado")]
        public IActionResult OrdenarPorEstado()
            => Ok(_servicio.OrdenarPorEstado());
    }
}
