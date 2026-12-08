<template>
  <div>
    <!-- Cabecera de Toma de Lista -->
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
        <span class="etiqueta-modulo">Toma de lista</span>
      </div>

      <div class="cabecera-usuario">
        <div class="info-usuario">
          <div class="nombre-usuario">Prof. Arturo Vera</div>
          <div class="rol-usuario">Docente · Facultad de Ingeniería</div>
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

    <!-- Contenedor principal -->
    <main class="contenedor-principal">
      <nav class="migajas-pan" aria-label="Ruta de navegación">
        <router-link to="/docente-panel">
          <span>&larr;</span> Volver al panel
        </router-link>
        <span class="separador">/</span>
        <span>{{ nombreMateria }}</span>
        <span class="separador">/</span>
        <span style="color: var(--color-texto-principal); font-weight: 600;">Toma de Lista</span>
      </nav>

      <div class="seccion-encabezado">
        <div>
          <h1 class="titulo-pagina">Toma de Lista · {{ nombreMateria }}</h1>
          <p class="descripcion-pagina">{{ codigoMateria }} · Paralelo A · 08:00 – 10:00 · Aula B-204</p>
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
            <div class="fecha-texto">{{ storageService.formatearFechaLarga(fechaSeleccionada) }}</div>
            <div class="periodo-texto">Registro de asistencia</div>
          </div>
        </div>
      </div>

      <!-- Aviso de día feriado (API HolidaysMap / Manta) -->
      <div
        v-if="feriadoActual"
        style="background: #fef3c7; border: 1px solid #f59e0b; color: #92400e; padding: 12px 16px; border-radius: 10px; margin-bottom: 18px; display: flex; align-items: center; gap: 10px; font-size: 0.92rem;"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <div>
          <strong>Día feriado: {{ feriadoActual.nombre }}</strong>
          <span style="margin-left: 6px; opacity: 0.85;">({{ feriadoActual.tipo }})</span>
        </div>
      </div>

      <!-- Contadores numéricos de asistencia -->
      <div class="cuadricula-asistencia-conteo">
        <div class="tarjeta-conteo-asistencia total">
          <div>
            <div class="etiqueta-conteo">Estudiantes</div>
            <div class="valor-conteo">{{ pad2(listaEstudiantes.length) }}</div>
          </div>
          <div class="icono-resumen">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-conteo-asistencia presente">
          <div>
            <div class="etiqueta-conteo">Presentes</div>
            <div class="valor-conteo">{{ pad2(cantidadPresentes) }}</div>
          </div>
          <div class="icono-resumen" style="color: var(--color-presente);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="8.5" cy="7" r="4"/>
              <polyline points="17 11 19 13 23 9"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-conteo-asistencia ausente">
          <div>
            <div class="etiqueta-conteo">Ausentes</div>
            <div class="valor-conteo">{{ pad2(cantidadAusentes) }}</div>
          </div>
          <div class="icono-resumen" style="color: var(--color-falta);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="8.5" cy="7" r="4"/>
              <line x1="18" y1="8" x2="22" y2="12"/>
              <line x1="22" y1="8" x2="18" y2="12"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-conteo-asistencia atraso">
          <div>
            <div class="etiqueta-conteo">Atrasados</div>
            <div class="valor-conteo">{{ pad2(cantidadAtrasados) }}</div>
          </div>
          <div class="icono-resumen" style="color: var(--color-atraso);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Sección de la lista de alumnos -->
      <div class="cabecera-seccion-tabla">
        <div>
          <h2 style="font-size: 1.15rem; font-weight: 700;">Estudiantes del Paralelo A</h2>
          <p style="font-size: 0.85rem; color: var(--color-texto-secundario);">Selecciona un estado por estudiante antes de guardar la asistencia.</p>
        </div>
        <button type="button" class="boton-marcar-todos" @click="marcarTodosPresentes">
          <span>✓</span> Marcar todos presentes
        </button>
      </div>

      <div class="contenedor-tabla">
        <table class="tabla-asistencia">
          <thead>
            <tr>
              <th class="col-numero">N.º</th>
              <th class="col-cedula">CÉDULA</th>
              <th>APELLIDOS Y NOMBRES</th>
              <th class="col-estado">ESTADO DE ASISTENCIA</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(estudiante, index) in listaEstudiantes" :key="estudiante.id">
              <td class="col-numero">{{ pad2(index + 1) }}</td>
              <td class="col-cedula">{{ estudiante.cedula }}</td>
              <td class="col-nombres">
                <div>{{ estudiante.nombres }}</div>
                <div
                  v-if="obtenerJustificacionEstudiante(estudiante)"
                  style="font-size: 0.76rem; margin-top: 2px; font-weight: 600;"
                  :style="{
                    color: obtenerJustificacionEstudiante(estudiante).estado === 'Aceptada'
                      ? 'var(--color-presente)'
                      : obtenerJustificacionEstudiante(estudiante).estado === 'Denegada'
                      ? 'var(--color-falta)'
                      : 'var(--color-atraso)'
                  }"
                >
                  Justificativo {{ obtenerJustificacionEstudiante(estudiante).id }}: {{ obtenerJustificacionEstudiante(estudiante).estado }}
                </div>
              </td>
              <td class="col-estado">
                <div class="grupo-botones-estado">
                  <button
                    type="button"
                    class="boton-opcion-estado"
                    :class="{ 'activo-presente': estudiante.estado === 'presente' }"
                    @click="cambiarEstado(estudiante, 'presente')"
                  >
                    <span v-if="estudiante.estado === 'presente'" class="icono-check-interno">✓ </span>Presente
                  </button>
                  <button
                    type="button"
                    class="boton-opcion-estado"
                    :class="{ 'activo-ausente': estudiante.estado === 'ausente' }"
                    @click="cambiarEstado(estudiante, 'ausente')"
                  >
                    <span v-if="estudiante.estado === 'ausente'" class="icono-check-interno">✓ </span>Ausente
                  </button>
                  <button
                    type="button"
                    class="boton-opcion-estado"
                    :class="{ 'activo-atraso': estudiante.estado === 'atraso' }"
                    @click="cambiarEstado(estudiante, 'atraso')"
                  >
                    <span v-if="estudiante.estado === 'atraso'" class="icono-check-interno">✓ </span>Atrasado
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="pie-tabla-info">
          <span>Mostrando {{ listaEstudiantes.length }} de {{ listaEstudiantes.length }} estudiantes · Ordenados por apellidos</span>
        </div>
      </div>

      <!-- Barra de acciones y confirmación inferior -->
      <div class="barra-inferior-acciones">
        <div class="info-estado-guardado">
          <div class="icono-estado-guardado">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
          </div>
          <div>
            <div class="titulo-estado-guardado">Cambios pendientes de guardar</div>
            <div class="detalle-estado-guardado">{{ textoDetalleGuardado }}</div>
          </div>
        </div>

        <div class="acciones-botones-derecha">
          <button type="button" class="boton-secundario" @click="volverPanel">
            Volver al panel
          </button>
          <button type="button" class="boton-primario" @click="guardarAsistencia">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
            <span>Guardar asistencia</span>
          </button>
        </div>
      </div>
    </main>

    <footer class="pie-pagina-principal">
      <div>Aula <span class="separador">·</span> Sistema de asistencia académica</div>
      <div>Periodo octubre 2026 – febrero 2027</div>
      <div><a href="#" @click.prevent>Ayuda y soporte</a></div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storageService } from '../services/storage'
import { verificarFeriadoManta } from '../services/holidaysMapService'
import '../../css/docente-toma-lista.css'

const route = useRoute()
const router = useRouter()

const fechaSeleccionada = ref(storageService.obtenerFechaSistema())
const feriadoActual = ref(null)

onMounted(async () => {
  feriadoActual.value = await verificarFeriadoManta(fechaSeleccionada.value)
})

const codigoMateria = computed(() => route.query.codigo || 'MAT-201')
const nombreMateria = computed(() => route.query.materia || 'Matemática II')

const listaEstudiantes = ref(storageService.obtenerListaEstudiantes(codigoMateria.value))
const solicitudesMateria = ref(
  storageService.obtenerSolicitudes().filter(s => s.codigoMateria === codigoMateria.value)
)

function coincideFechaSolicitud(fechaFalta, fechaISO) {
  if (!fechaFalta || !fechaISO) return false
  if (fechaFalta === fechaISO) return true
  const meses = { ene: '01', feb: '02', mar: '03', abr: '04', may: '05', jun: '06', jul: '07', ago: '08', sep: '09', oct: '10', nov: '11', dic: '12' }
  const partes = fechaFalta.trim().toLowerCase().split(/\s+/)
  if (partes.length === 3 && meses[partes[1]]) {
    const iso = `${partes[2]}-${meses[partes[1]]}-${partes[0].padStart(2, '0')}`
    return iso === fechaISO
  }
  return false
}

function obtenerJustificacionEstudiante(estudiante) {
  const primerApellido = estudiante.nombres.split(' ')[0].toLowerCase()
  return solicitudesMateria.value.find(
    s =>
      s.estudiante.toLowerCase().includes(primerApellido) &&
      coincideFechaSolicitud(s.fechaFalta, fechaSeleccionada.value)
  )
}

const cantidadPresentes = computed(() => listaEstudiantes.value.filter(e => e.estado === 'presente').length)
const cantidadAusentes = computed(() => listaEstudiantes.value.filter(e => e.estado === 'ausente').length)
const cantidadAtrasados = computed(() => listaEstudiantes.value.filter(e => e.estado === 'atraso').length)
const cantidadSinAsignar = computed(() => listaEstudiantes.value.filter(e => !e.estado).length)

const textoDetalleGuardado = computed(() => {
  if (cantidadSinAsignar.value === 0) {
    return `Los ${listaEstudiantes.value.length} estudiantes tienen un estado asignado.`
  }
  return `Atención: Hay ${cantidadSinAsignar.value} estudiante(s) sin estado asignado.`
})

function pad2(n) {
  return String(n).padStart(2, '0')
}

function cambiarEstado(estudiante, nuevoEstado) {
  estudiante.estado = nuevoEstado
  storageService.guardarListaEstudiantes(codigoMateria.value, listaEstudiantes.value)
}

function marcarTodosPresentes() {
  listaEstudiantes.value.forEach(e => {
    e.estado = 'presente'
  })
  storageService.guardarListaEstudiantes(codigoMateria.value, listaEstudiantes.value)
}

function guardarAsistencia() {
  if (cantidadSinAsignar.value > 0) {
    alert('Advertencia: Todos los estudiantes deben tener un estado asignado antes de guardar.')
    return
  }

  storageService.guardarListaEstudiantes(codigoMateria.value, listaEstudiantes.value)
  storageService.registrarAsistenciaEnHistorial(codigoMateria.value, listaEstudiantes.value)
  storageService.guardarUltimoRegistroAsistencia({
    codigoMateria: codigoMateria.value,
    nombreMateria: nombreMateria.value,
    presentes: cantidadPresentes.value,
    ausentes: cantidadAusentes.value,
    atrasados: cantidadAtrasados.value,
    total: listaEstudiantes.value.length,
    fechaHora: new Date().toLocaleString('es-ES')
  })

  router.push('/docente-asistencia-guardada')
}

function volverPanel() {
  if (confirm('¿Deseas volver al panel de materias?')) {
    router.push('/docente-panel')
  }
}

function cerrarSesion() {
  storageService.cerrarSesion()
  router.push('/login')
}
</script>
