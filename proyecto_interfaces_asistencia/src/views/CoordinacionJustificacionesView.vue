<template>
  <div>
    <!-- Cabecera de Coordinación -->
    <header class="cabecera-principal">
      <div class="cabecera-logo">
        <div class="icono-logo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c3 3 9 3 12 0v-5"/>
          </svg>
        </div>
        <span>Aula <span class="separador">·</span> <span class="texto-asistencia">Asistencia</span></span>
      </div>

      <div class="cabecera-centro">
        <span class="etiqueta-modulo">Panel de coordinación</span>
      </div>

      <div class="cabecera-usuario">
        <div class="info-usuario">
          <div class="nombre-usuario">Coordinación académica</div>
          <div class="rol-usuario">Facultad de Ingeniería · ULEAM</div>
        </div>
        <a href="#" class="boton-cerrar-sesion" title="Cerrar sesión" @click.prevent="cerrarSesion">
          <span>Cerrar sesión</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </a>
      </div>
    </header>

    <main class="contenedor-principal">
      <nav class="migajas-pan" aria-label="Ruta de navegación">
        <a href="#" @click.prevent>Gestión de asistencia</a>
        <span class="separador">/</span>
        <span style="color: var(--color-texto-principal); font-weight: 600;">Coordinación</span>
      </nav>

      <div class="seccion-encabezado">
        <div>
          <h1 class="titulo-pagina">Coordinación · Justificaciones</h1>
          <p class="descripcion-pagina">Revisa el respaldo de cada solicitud y registra su aceptación o denegación.</p>
        </div>

        <div class="caja-fecha-periodo">
          <div class="icono-calendario">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div>
            <div class="fecha-texto">{{ storageService.formatearFechaLarga(storageService.obtenerFechaSistema()) }}</div>
            <div class="periodo-texto">Periodo académico 2026 – 2027</div>
          </div>
        </div>
      </div>

      <!-- 4 Métricas de resumen -->
      <div class="cuadricula-resumen">
        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Solicitudes recibidas</div>
            <div class="valor-resumen" style="color: var(--color-primario);">{{ pad2(listaSolicitudes.length) }}</div>
            <div style="font-size: 0.78rem; color: var(--color-texto-secundario); margin-top: 4px;">Total del periodo</div>
          </div>
          <div class="icono-resumen">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Pendientes</div>
            <div class="valor-resumen" style="color: var(--color-atraso);">{{ pad2(totalPendientes) }}</div>
            <div style="font-size: 0.78rem; color: var(--color-texto-secundario); margin-top: 4px;">Por revisar</div>
          </div>
          <div class="icono-resumen" style="color: var(--color-atraso);">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Aceptadas</div>
            <div class="valor-resumen" style="color: var(--color-presente);">{{ pad2(totalAceptadas) }}</div>
            <div style="font-size: 0.78rem; color: var(--color-texto-secundario); margin-top: 4px;">Revisión favorable</div>
          </div>
          <div class="icono-resumen" style="color: var(--color-presente);">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Denegadas</div>
            <div class="valor-resumen" style="color: var(--color-falta);">{{ pad2(totalDenegadas) }}</div>
            <div style="font-size: 0.78rem; color: var(--color-texto-secundario); margin-top: 4px;">Revisión no favorable</div>
          </div>
          <div class="icono-resumen" style="color: var(--color-falta);">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="15" y1="9" x2="9" y2="15"/>
              <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Lista y Detalle -->
      <div class="cuadricula-coordinacion">
        <div class="panel-lista-solicitudes">
          <div class="cabecera-panel-lista">
            <div class="fila-titulo-conteo">
              <h2 class="titulo-lista-solicitudes">Solicitudes de justificación</h2>
              <span class="total-solicitudes-texto">{{ listaSolicitudes.length }} solicitudes en este periodo</span>
            </div>

            <div class="contenedor-buscador-estudiante">
              <svg class="icono-lupa" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input v-model="textoBusqueda" type="text" class="input-buscador-estudiante" placeholder="Buscar por nombre del estudiante">
            </div>

            <div class="barra-filtros-chips">
              <button type="button" class="boton-chip-filtro" :class="{ activo: filtroEstado === 'Todas' }" @click="filtroEstado = 'Todas'">
                Todas {{ listaSolicitudes.length }}
              </button>
              <button type="button" class="boton-chip-filtro" :class="{ activo: filtroEstado === 'Pendiente' }" @click="filtroEstado = 'Pendiente'">
                Pendientes {{ totalPendientes }}
              </button>
              <button type="button" class="boton-chip-filtro" :class="{ activo: filtroEstado === 'Aceptada' }" @click="filtroEstado = 'Aceptada'">
                Aceptadas {{ totalAceptadas }}
              </button>
              <button type="button" class="boton-chip-filtro" :class="{ activo: filtroEstado === 'Denegada' }" @click="filtroEstado = 'Denegada'">
                Denegadas {{ totalDenegadas }}
              </button>
            </div>
          </div>

          <div style="overflow-x: auto;">
            <table class="tabla-solicitudes-coordinacion">
              <thead>
                <tr>
                  <th>ESTUDIANTE</th>
                  <th>MATERIA</th>
                  <th>FECHA DE FALTA</th>
                  <th>ESTADO</th>
                  <th style="width: 20px;"></th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="solicitudesFiltradas.length === 0">
                  <td colspan="5" style="text-align: center; padding: 24px; color: var(--color-texto-apagado);">
                    No se encontraron solicitudes con los criterios indicados.
                  </td>
                </tr>
                <tr
                  v-for="solicitud in solicitudesFiltradas"
                  :key="solicitud.id"
                  class="fila-solicitud"
                  :class="{ seleccionada: solicitud.id === idSeleccionada }"
                  @click="seleccionarSolicitud(solicitud)"
                >
                  <td>
                    <div class="nombre-estudiante-solicitud">{{ solicitud.estudiante }}</div>
                    <div class="codigo-solicitud-estudiante">Solicitud {{ solicitud.id }}</div>
                  </td>
                  <td>
                    <div class="materia-nombre-fila">{{ solicitud.materia }}</div>
                    <div class="paralelo-codigo-fila">{{ solicitud.codigoMateria }} · {{ solicitud.paralelo }}</div>
                  </td>
                  <td>
                    <div class="fecha-falta-fila">{{ solicitud.fechaFalta }}</div>
                  </td>
                  <td>
                    <span class="insignia-estado" :class="claseEstado(solicitud.estado)">{{ solicitud.estado }}</span>
                  </td>
                  <td class="flecha-solicitud">&gt;</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="pie-tabla-info">
            <span>Mostrando {{ solicitudesFiltradas.length }} de {{ listaSolicitudes.length }} solicitudes</span>
            <span>Pendientes primero</span>
          </div>
        </div>

        <!-- Columna Derecha: Detalle -->
        <div v-if="solicitudActual" class="panel-detalle-solicitud">
          <div class="cabecera-panel-detalle">
            <h2 class="titulo-detalle-solicitud">Detalle de la solicitud</h2>
            <span class="codigo-detalle-badge">{{ solicitudActual.id }}</span>
          </div>

          <div class="info-alumno-detalle">
            <div>
              <h3 class="nombre-alumno-grande">{{ solicitudActual.estudiante }}</h3>
              <div class="subtitulo-alumno-detalle">{{ solicitudActual.carrera }}</div>
              <div class="fecha-envio-detalle">{{ solicitudActual.fechaEnvio }}</div>
            </div>
            <span class="insignia-estado" :class="claseEstado(solicitudActual.estado)">{{ solicitudActual.estado }}</span>
          </div>

          <div class="bloque-campo-detalle">
            <div class="etiqueta-campo-detalle">Materia</div>
            <div class="valor-campo-detalle">{{ solicitudActual.materia }} · {{ solicitudActual.codigoMateria }} · {{ solicitudActual.paralelo }}</div>
          </div>

          <div class="fila-dos-columnas-detalle">
            <div>
              <div class="etiqueta-campo-detalle">Fecha de la falta</div>
              <div class="valor-campo-detalle">{{ solicitudActual.fechaFaltaLarga }}</div>
              <div style="font-size: 0.8rem; color: var(--color-texto-secundario);">{{ solicitudActual.horario }}</div>
            </div>

            <div>
              <div class="etiqueta-campo-detalle">Docente</div>
              <div class="valor-campo-detalle">{{ solicitudActual.docente }}</div>
              <div style="font-size: 0.8rem; color: var(--color-texto-secundario);">{{ solicitudActual.aula }}</div>
            </div>
          </div>

          <div class="bloque-campo-detalle">
            <div class="etiqueta-campo-detalle">Motivo de la justificación</div>
            <div class="valor-campo-detalle" style="color: var(--color-primario);">{{ solicitudActual.motivo }}</div>
          </div>

          <div class="bloque-campo-detalle">
            <div class="etiqueta-campo-detalle">Descripción</div>
            <div class="descripcion-justificacion-caja">{{ solicitudActual.descripcion }}</div>
          </div>

          <div class="bloque-campo-detalle">
            <div class="etiqueta-campo-detalle">Documento de respaldo</div>
            <div class="tarjeta-documento-adjunto" @click="abrirDocumento" style="cursor: pointer;" title="Haz clic para visualizar el documento">
              <div class="info-archivo-adjunto">
                <div class="icono-pdf-verde">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                  </svg>
                </div>
                <div>
                  <div class="nombre-archivo-pdf">{{ solicitudActual.archivo }}</div>
                  <div class="peso-archivo-pdf">{{ solicitudActual.archivoTamano }}</div>
                </div>
              </div>
              <button
                type="button"
                @click.stop="descargarDocumento"
                title="Descargar documento de respaldo"
                style="background: transparent; border: none; padding: 6px; cursor: pointer; border-radius: 6px; display: flex; align-items: center; justify-content: center;"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-texto-secundario);">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
              </button>
            </div>
            <a href="#" class="enlace-abrir-documento" @click.prevent="abrirDocumento">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              <span>Abrir documento para revisión</span>
            </a>
          </div>

          <div class="bloque-campo-detalle">
            <div class="cabecera-observaciones-coordinacion">
              <div class="etiqueta-campo-detalle">Observaciones de coordinación</div>
              <div class="estado-observaciones-texto" :style="{ color: solicitudActual.observacion ? 'var(--color-primario)' : 'var(--color-texto-apagado)' }">
                {{ solicitudActual.observacion ? 'Registrada' : 'Sin registrar' }}
              </div>
            </div>
            <textarea
              ref="inputObservacion"
              v-model="observacionInput"
              class="textarea-observacion-coordinacion"
              placeholder="Escribe el resultado de la revisión o el motivo de la denegación."
            ></textarea>
            <div class="nota-obligatoria-denegar">
              Obligatorias al denegar. El estudiante podrá ver la observación junto con la decisión.
            </div>
          </div>

          <div class="fila-botones-decision">
            <button type="button" class="boton-aceptar-decision" @click="aceptarJustificacion">
              <span>✓</span> Aceptar justificación
            </button>
            <button type="button" class="boton-denegar-decision" @click="denegarJustificacion">
              <span>✕</span> Denegar justificación
            </button>
          </div>

          <div class="nota-pie-decision">
            La solicitud seguirá pendiente hasta registrar una decisión.
          </div>
        </div>
      </div>

      <div class="aviso-informativo">
        <div class="icono-aviso">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
        </div>
        <span>Selecciona una solicitud para consultar su motivo, revisar el respaldo y registrar la decisión de coordinación.</span>
      </div>
    </main>

    <footer class="pie-pagina-principal">
      <div>Aula <span class="separador">·</span> Sistema de asistencia académica</div>
      <div>Periodo octubre 2026 – febrero 2027</div>
      <div><a href="#" @click.prevent>Ayuda y soporte</a></div>
    </footer>

    <!-- Modal Visor de Documento de Respaldo -->
    <div
      v-if="mostrarVisorDocumento && solicitudActual"
      @click.self="mostrarVisorDocumento = false"
      style="position: fixed; inset: 0; background: rgba(15, 23, 42, 0.6); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 20px;"
    >
      <div style="background: #fff; border-radius: 14px; max-width: 780px; width: 100%; max-height: 90vh; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.2);">
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid #e2e8f0;">
          <div>
            <div style="font-weight: 700; font-size: 1.05rem; color: #0f172a;">Documento de respaldo · {{ solicitudActual.archivo }}</div>
            <div style="font-size: 0.82rem; color: #64748b;">{{ solicitudActual.estudiante }} · {{ solicitudActual.archivoTamano }}</div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            <button
              type="button"
              @click="descargarDocumento"
              style="background: #0f766e; border: none; border-radius: 8px; padding: 6px 12px; cursor: pointer; font-weight: 600; color: #fff;"
            >
              Descargar
            </button>
            <button
              type="button"
              @click="mostrarVisorDocumento = false"
              style="background: #f1f5f9; border: none; border-radius: 8px; padding: 6px 12px; cursor: pointer; font-weight: 600; color: #334155;"
            >
              Cerrar
            </button>
          </div>
        </div>

        <div style="padding: 20px; overflow-y: auto; flex: 1; background: #f8fafc; display: flex; justify-content: center; align-items: flex-start;">
          <img
            v-if="solicitudActual.archivoDataUrl && solicitudActual.archivoDataUrl.startsWith('data:image/')"
            :src="solicitudActual.archivoDataUrl"
            :alt="solicitudActual.archivo"
            style="max-width: 100%; max-height: 65vh; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);"
          >
          <iframe
            v-else-if="solicitudActual.archivoDataUrl"
            :src="solicitudActual.archivoDataUrl"
            style="width: 100%; height: 65vh; border: 1px solid #e2e8f0; border-radius: 8px; background: #fff;"
          ></iframe>
          <div
            v-else
            style="background: #fff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 28px; width: 100%; max-width: 560px; box-shadow: 0 4px 14px rgba(0,0,0,0.05);"
          >
            <div style="border-bottom: 2px solid #0f766e; padding-bottom: 12px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
              <strong style="color: #0f766e; font-size: 1rem;">DOCUMENTO JUSTIFICATIVO</strong>
              <span style="font-size: 0.8rem; color: #64748b;">{{ solicitudActual.id }}</span>
            </div>
            <p style="margin: 6px 0; font-size: 0.9rem;"><strong>Estudiante:</strong> {{ solicitudActual.estudiante }}</p>
            <p style="margin: 6px 0; font-size: 0.9rem;"><strong>Materia:</strong> {{ solicitudActual.materia }} ({{ solicitudActual.codigoMateria }})</p>
            <p style="margin: 6px 0; font-size: 0.9rem;"><strong>Fecha de falta:</strong> {{ solicitudActual.fechaFaltaLarga || solicitudActual.fechaFalta }}</p>
            <p style="margin: 6px 0; font-size: 0.9rem;"><strong>Motivo:</strong> {{ solicitudActual.motivo }}</p>
            <div style="margin-top: 14px; padding: 12px; background: #f8fafc; border-radius: 8px; font-size: 0.88rem; color: #334155; line-height: 1.5;">
              {{ solicitudActual.descripcion }}
            </div>
            <div style="margin-top: 18px; font-size: 0.78rem; color: #64748b; text-align: right;">
              Archivo adjunto: {{ solicitudActual.archivo }} ({{ solicitudActual.archivoTamano }})
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { storageService } from '../services/storage'
import '../../css/coordinacion-justificaciones.css'

const router = useRouter()

const listaSolicitudes = ref(storageService.obtenerSolicitudes())
const idSeleccionada = ref(listaSolicitudes.value[0]?.id || 'J-2026-006')
const filtroEstado = ref('Todas')
const textoBusqueda = ref('')
const inputObservacion = ref(null)

const solicitudActual = computed(() =>
  listaSolicitudes.value.find(s => s.id === idSeleccionada.value) || listaSolicitudes.value[0]
)

const observacionInput = ref(solicitudActual.value?.observacion || '')

const totalPendientes = computed(() => listaSolicitudes.value.filter(s => s.estado === 'Pendiente').length)
const totalAceptadas = computed(() => listaSolicitudes.value.filter(s => s.estado === 'Aceptada').length)
const totalDenegadas = computed(() => listaSolicitudes.value.filter(s => s.estado === 'Denegada').length)

const solicitudesFiltradas = computed(() => {
  const q = textoBusqueda.value.trim().toLowerCase()
  return listaSolicitudes.value.filter(s => {
    const coincideFiltro = filtroEstado.value === 'Todas' || s.estado === filtroEstado.value
    const coincideBusqueda =
      q === '' || s.estudiante.toLowerCase().includes(q) || s.materia.toLowerCase().includes(q)
    return coincideFiltro && coincideBusqueda
  })
})

function pad2(n) {
  return String(n).padStart(2, '0')
}

function claseEstado(estado) {
  if (estado === 'Pendiente') return 'pendiente'
  if (estado === 'Aceptada') return 'aceptada'
  return 'denegada'
}

function seleccionarSolicitud(solicitud) {
  idSeleccionada.value = solicitud.id
  observacionInput.value = solicitud.observacion || ''
}

function aceptarJustificacion() {
  const solicitud = solicitudActual.value
  if (!solicitud) return

  if (solicitud.estado === 'Aceptada') {
    alert('Esta solicitud ya se encuentra aprobada.')
    return
  }

  if (confirm(`¿Confirmas la APROBACIÓN de la justificación para el estudiante ${solicitud.estudiante}?`)) {
    solicitud.estado = 'Aceptada'
    const textoObs = observacionInput.value.trim()
    solicitud.observacion = textoObs !== '' ? textoObs : 'Solicitud de justificación aprobada por Coordinación Académica.'
    observacionInput.value = solicitud.observacion
    storageService.guardarSolicitudes(listaSolicitudes.value)
    storageService.aplicarDecisionJustificacion(solicitud)
    alert(`¡Solicitud ${solicitud.id} ACEPTADA correctamente!`)
  }
}

function denegarJustificacion() {
  const solicitud = solicitudActual.value
  if (!solicitud) return

  const textoObs = observacionInput.value.trim()
  if (textoObs === '') {
    alert("Atención: Para denegar una solicitud es OBLIGATORIO ingresar el motivo en el campo 'Observaciones de coordinación'.")
    inputObservacion.value?.focus()
    return
  }

  if (confirm(`¿Confirmas la DENEGACIÓN de la justificación para ${solicitud.estudiante}?`)) {
    solicitud.estado = 'Denegada'
    solicitud.observacion = textoObs
    storageService.guardarSolicitudes(listaSolicitudes.value)
    storageService.aplicarDecisionJustificacion(solicitud)
    alert(`Solicitud ${solicitud.id} DENEGADA. Se ha notificado la observación al estudiante.`)
  }
}

const mostrarVisorDocumento = ref(false)

function abrirDocumento() {
  if (!solicitudActual.value) return
  mostrarVisorDocumento.value = true
}

function descargarDocumento() {
  if (!solicitudActual.value) return
  const sol = solicitudActual.value
  const enlace = document.createElement('a')

  if (sol.archivoDataUrl) {
    enlace.href = sol.archivoDataUrl
    enlace.download = sol.archivo || 'documento_respaldo'
  } else {
    const contenido = [
      `DOCUMENTO JUSTIFICATIVO - ${sol.id}`,
      `Estudiante: ${sol.estudiante}`,
      `Materia: ${sol.materia} (${sol.codigoMateria})`,
      `Fecha de falta: ${sol.fechaFaltaLarga || sol.fechaFalta}`,
      `Motivo: ${sol.motivo}`,
      `Descripción: ${sol.descripcion}`,
      `Archivo de referencia: ${sol.archivo}`
    ].join('\n')
    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' })
    enlace.href = URL.createObjectURL(blob)
    enlace.download = (sol.archivo || 'respaldo').replace(/\.[^.]+$/, '') + '.txt'
  }

  document.body.appendChild(enlace)
  enlace.click()
  document.body.removeChild(enlace)
}

function cerrarSesion() {
  storageService.cerrarSesion()
  router.push('/login')
}
</script>
