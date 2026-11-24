import { component$, useStore, useVisibleTask$, useStyles$, $ } from "@builder.io/qwik";
import type { Paciente } from "./logica";
import { TIPOS_SANGRE, STORAGE_KEY } from "./logica";
import estilos from "./registro.css?inline";

interface Estado {
  pacientes: Paciente[];
  form: Paciente;
  errores: Partial<Record<keyof Paciente, string>>;
  editandoIndex: number;
}

export const Registro = component$(() => {
  useStyles$(estilos);

  const estado = useStore<Estado>({
    pacientes: [],
    form: { nombre: "", cedula: "", telefono: "", sangre: "" },
    errores: {},
    editandoIndex: -1,
  });

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(() => {
    const guardados = localStorage.getItem(STORAGE_KEY);
    if (guardados) {
      estado.pacientes = JSON.parse(guardados) as Paciente[];
    }
  });

  const guardar = $(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estado.pacientes));
  });

  const limpiar = $(() => {
    estado.form = { nombre: "", cedula: "", telefono: "", sangre: "" };
    estado.errores = {};
    estado.editandoIndex = -1;
  });

  const validar = $(() => {
    const e: Partial<Record<keyof Paciente, string>> = {};
    if (!estado.form.nombre.trim()) e.nombre = "El nombre es obligatorio.";
    if (!/^\d{10}$/.test(estado.form.cedula)) e.cedula = "La cedula debe tener exactamente 10 digitos.";
    if (!/^\d{10}$/.test(estado.form.telefono)) e.telefono = "El telefono debe tener exactamente 10 digitos.";
    if (!estado.form.sangre) e.sangre = "Seleccione el tipo de sangre.";
    estado.errores = e;
    return Object.keys(e).length === 0;
  });

  return (
    <div class="contenedor-registro">
      <h1>Sistema de Registro de Pacientes</h1>

      <div class="formulario-paciente">
        <h2>{estado.editandoIndex >= 0 ? "Editar Paciente" : "Nuevo Paciente"}</h2>

        <div class="grid-campos">
          <div class="campo">
            <label>Nombre completo</label>
            <input
              type="text"
              placeholder="Ej: Juan Perez"
              value={estado.form.nombre}
              onInput$={(e) => (estado.form.nombre = (e.target as HTMLInputElement).value)}
            />
            {estado.errores.nombre && <span class="mensaje-error">{estado.errores.nombre}</span>}
          </div>

          <div class="campo">
            <label>Cedula (10 digitos)</label>
            <input
              type="text"
              placeholder="Ej: 1712345678"
              value={estado.form.cedula}
              onInput$={(e) => (estado.form.cedula = (e.target as HTMLInputElement).value)}
            />
            {estado.errores.cedula && <span class="mensaje-error">{estado.errores.cedula}</span>}
          </div>

          <div class="campo">
            <label>Telefono (10 digitos)</label>
            <input
              type="text"
              placeholder="Ej: 0987654321"
              value={estado.form.telefono}
              onInput$={(e) => (estado.form.telefono = (e.target as HTMLInputElement).value)}
            />
            {estado.errores.telefono && <span class="mensaje-error">{estado.errores.telefono}</span>}
          </div>

          <div class="campo">
            <label>Tipo de sangre</label>
            <select
              value={estado.form.sangre}
              onChange$={(e) => (estado.form.sangre = (e.target as HTMLSelectElement).value)}
            >
              <option value="">-- Seleccione --</option>
              {TIPOS_SANGRE.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {estado.errores.sangre && <span class="mensaje-error">{estado.errores.sangre}</span>}
          </div>
        </div>

        <div class="acciones-formulario">
          <button
            class="btn-primario"
            onClick$={async () => {
              const ok = await validar();
              if (!ok) return;
              if (estado.editandoIndex >= 0) {
                estado.pacientes[estado.editandoIndex] = { ...estado.form };
              } else {
                estado.pacientes = [...estado.pacientes, { ...estado.form }];
              }
              await guardar();
              await limpiar();
            }}
          >
            {estado.editandoIndex >= 0 ? "Actualizar" : "Registrar"}
          </button>
          <button class="btn-secundario" onClick$={limpiar}>Cancelar</button>
        </div>
      </div>

      <div class="seccion-lista">
        <h2>Pacientes Registrados ({estado.pacientes.length})</h2>
        {estado.pacientes.length === 0 ? (
          <div class="sin-pacientes">No hay pacientes registrados aun.</div>
        ) : (
          <table class="tabla-pacientes">
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Cedula</th>
                <th>Telefono</th>
                <th>Sangre</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {estado.pacientes.map((p, i) => (
                <tr key={p.cedula + i}>
                  <td>{i + 1}</td>
                  <td>{p.nombre}</td>
                  <td>{p.cedula}</td>
                  <td>{p.telefono}</td>
                  <td><span class="badge-sangre">{p.sangre}</span></td>
                  <td>
                    <div class="acciones-fila">
                      <button
                        class="btn-editar"
                        onClick$={() => {
                          estado.form = { ...p };
                          estado.editandoIndex = i;
                        }}
                      >Editar</button>
                      <button
                        class="btn-peligro"
                        onClick$={async () => {
                          const copia = [...estado.pacientes];
                          copia.splice(i, 1);
                          estado.pacientes = copia;
                          await guardar();
                        }}
                      >Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
});