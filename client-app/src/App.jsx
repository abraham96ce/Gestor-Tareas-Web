// ============================================================================
// App.jsx
// GESTOR DE TAREAS (Frontend con React + Tailwind)
//
// Este componente administra el frontend completo de la aplicación:
// - lectura, agregado, edición, eliminación y completado de tareas
// - paginación
// - ordenamiento local
// - modal de edición
// - modo oscuro persistente
//
// Se comunica con el backend mediante TareasService.js
// ============================================================================

import React, { useState, useEffect } from "react";
import { TareasService } from "./TareasService";

export default function App() {

  // ---------------------------------------------------------------------------
  // ESTADOS PRINCIPALES
  // ---------------------------------------------------------------------------
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [pagina, setPagina] = useState(1);
  const porPagina = 5;

  // ---------------------------------------------------------------------------
  // ESTADOS PARA MODO DE EDICIÓN
  // ---------------------------------------------------------------------------
  const [editandoId, setEditandoId] = useState(null);
  const [editTitulo, setEditTitulo] = useState("");
  const [editDescripcion, setEditDescripcion] = useState("");

  // ---------------------------------------------------------------------------
  // FUNCIÓN: cargar()
  // Obtiene todas las tareas desde el backend y actualiza el estado local.
  // ---------------------------------------------------------------------------
  const cargar = async () => {
    const data = await TareasService.obtenerTodas();
    setTareas(Array.isArray(data) ? data : []);
  };

  // Cargar tareas al montar el componente
  useEffect(() => {
    cargar();
  }, []);

  // ---------------------------------------------------------------------------
  // FUNCIÓN: agregar()
  // Agrega una nueva tarea y recarga la lista.
  // ---------------------------------------------------------------------------
  const agregar = async () => {
    if (!titulo.trim()) return;
    await TareasService.agregar({ titulo, descripcion });
    setTitulo("");
    setDescripcion("");
    cargar();
  };

  // ---------------------------------------------------------------------------
  // FUNCIÓN: completar(id)
  // Marca una tarea como completada en el backend.
  // ---------------------------------------------------------------------------
  const completar = async (id) => {
    await TareasService.completar(id);
    cargar();
  };

  // ---------------------------------------------------------------------------
  // FUNCIÓN: eliminar(id)
  // Elimina una tarea. Solicita confirmación.
  // ---------------------------------------------------------------------------
  const eliminar = async (id) => {
    if (!confirm("¿Eliminar la tarea?")) return;
    await TareasService.eliminar(id);
    cargar();
  };

  // ---------------------------------------------------------------------------
  // FUNCIÓN: iniciarEdicion(t)
  // Activa la edición de una tarea y precarga sus valores.
  // ---------------------------------------------------------------------------
  const iniciarEdicion = (t) => {
    setEditandoId(t.id);
    setEditTitulo(t.titulo);
    setEditDescripcion(t.descripcion ?? "");
  };

  // ---------------------------------------------------------------------------
  // FUNCIÓN: guardarEdicion()
  // Envía los cambios al backend y recarga la lista.
  // ---------------------------------------------------------------------------
  const guardarEdicion = async () => {
    if (!editTitulo.trim()) return;
    await TareasService.editar(editandoId, {
      titulo: editTitulo,
      descripcion: editDescripcion,
      completada: false,
    });
    setEditandoId(null);
    setEditTitulo("");
    setEditDescripcion("");
    cargar();
  };

  // ---------------------------------------------------------------------------
  // FUNCIÓN: ordenar(tipo)
  // Ordena localmente la lista de tareas:
  //   - por ID
  //   - por título (alfabético)
  //   - por estado (completadas primero)
  // ---------------------------------------------------------------------------
  const ordenar = (tipo) => {
    const copia = [...tareas];
    if (tipo === "titulo") copia.sort((a, b) => a.titulo.localeCompare(b.titulo));
    else if (tipo === "id") copia.sort((a, b) => a.id - b.id);
    else if (tipo === "estado") copia.sort((a, b) => b.completada - a.completada);
    setTareas(copia);
  };

  // ---------------------------------------------------------------------------
  // PAGINACIÓN
  // Calcula las tareas que deben mostrarse para la página actual.
  // ---------------------------------------------------------------------------
  const inicio = (pagina - 1) * porPagina;
  const paginadas = tareas.slice(inicio, inicio + porPagina);
  const totalPaginas = Math.max(1, Math.ceil(tareas.length / porPagina));

  // ---------------------------------------------------------------------------
  // MODO OSCURO
  // Coloca la clase "dark" en <html> y guarda preferencia en localStorage.
  // ---------------------------------------------------------------------------
  const [dark, setDark] = useState(() => localStorage.getItem("dark") === "1");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("dark", dark ? "1" : "0");
  }, [dark]);

  // ============================================================================
  // RENDER
  // ============================================================================
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6">
      <div className="max-w-3xl mx-auto">

        {/* ---------------------------------------------------- */}
        {/* ENCABEZADO */}
        {/* ---------------------------------------------------- */}
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Gestor de Tareas</h1>

          <div className="flex items-center gap-3">
            {/* Toggle modo oscuro */}
            <button
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
              onClick={() => setDark(!dark)}
            >
              {dark ? "🌙 Dark" : "☀️ Light"}
            </button>
          </div>
        </header>

        {/* ---------------------------------------------------- */}
        {/* FORMULARIO: AGREGAR TAREA */}
        {/* ---------------------------------------------------- */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4">
          <div className="grid gap-2">
            <input
              className="border p-2 rounded bg-white dark:bg-gray-900"
              placeholder="Título"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />

            <input
              className="border p-2 rounded bg-white dark:bg-gray-900"
              placeholder="Descripción (opcional)"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />

            <div className="flex gap-2">
              <button onClick={agregar} className="bg-blue-600 text-white px-3 py-1 rounded">
                Agregar
              </button>
              <button onClick={() => { setTitulo(""); setDescripcion(""); }} className="px-3 py-1 border rounded">
                Limpiar
              </button>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* ORDEN Y PAGINACIÓN */}
        {/* ---------------------------------------------------- */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-2">
            <button className="btn" onClick={() => ordenar("id")}>Ordenar por ID</button>
            <button className="btn" onClick={() => ordenar("titulo")}>Título</button>
            <button className="btn" onClick={() => ordenar("estado")}>Completadas</button>
          </div>

          {/* Controles de paginación */}
          <div className="flex items-center gap-2">
            <button className="btn" disabled={pagina === 1} onClick={() => setPagina(pagina - 1)}>⬅</button>
            <span>Página {pagina} / {totalPaginas}</span>
            <button className="btn" disabled={pagina === totalPaginas} onClick={() => setPagina(pagina + 1)}>➡</button>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* LISTA DE TAREAS */}
        {/* ---------------------------------------------------- */}
        <div className="space-y-3">
          {paginadas.length === 0 && (
            <div className="text-center py-6">No hay tareas.</div>
          )}

          {paginadas.map((t) => (
            <div key={t.id} className="bg-white dark:bg-gray-800 p-4 rounded shadow flex justify-between items-start">
              <div className="w-full">

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">{t.titulo}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{t.descripcion}</p>
                  </div>
                  <div className="text-sm">
                    {t.completada ? (
                      <span className="text-green-500">✔ Completada</span>
                    ) : (
                      <span className="text-yellow-400">Pendiente</span>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex gap-2">

                  {/* Botón completar */}
                  {!t.completada && (
                    <button className="btn-green" onClick={() => completar(t.id)}>
                      Completar
                    </button>
                  )}

                  {/* Botón eliminar */}
                  <button className="btn-red" onClick={() => eliminar(t.id)}>
                    Eliminar
                  </button>

                  {/* ---------------------------------------------------- */}
                  {/* BOTÓN EDITAR (deshabilitado si es completada) */}
                  {/* ---------------------------------------------------- */}
                  <button
                    className={`btn ${t.completada ? "opacity-40 cursor-not-allowed" : ""}`}
                    disabled={t.completada}
                    onClick={() => !t.completada && iniciarEdicion(t)}
                  >
                    Editar
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ---------------------------------------------------- */}
        {/* EDITOR DE TAREAS (MODAL INLINE) */}
        {/* ---------------------------------------------------- */}
        {editandoId && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white dark:bg-gray-800 p-6 rounded shadow w-full max-w-xl">
              <h2 className="text-xl font-bold mb-3">Editar tarea</h2>

              {/* Inputs con estilo más visible */}
              <input
                className="border p-2 w-full mb-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-300"
                value={editTitulo}
                onChange={(e) => setEditTitulo(e.target.value)}
              />

              <input
                className="border p-2 w-full mb-2 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-300"
                value={editDescripcion}
                onChange={(e) => setEditDescripcion(e.target.value)}
              />

              <div className="flex gap-2 justify-end">
                <button className="btn" onClick={() => setEditandoId(null)}>
                  Cancelar
                </button>
                <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={guardarEdicion}>
                  Guardar
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
