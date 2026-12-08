<template>
  <div>
    <!-- Cabecera del Panel Docente -->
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
        <span class="etiqueta-modulo">Panel docente</span>
      </div>

      <div class="cabecera-usuario">
        <div class="info-usuario">
          <div class="nombre-usuario">{{ nombreDocente }}</div>
          <div class="rol-usuario">Docente · Facultad de Ingeniería</div>
        </div>
        <button type="button" class="boton-cerrar-sesion" title="Cerrar sesión" @click="cerrarSesion">
          <span>Cerrar sesión</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>
    </header>

    <!-- Contenido principal -->
    <main class="contenedor-principal">
      <div class="seccion-encabezado">
        <div>
          <div class="saludo-subtitulo">Buenos días, Arturo</div>
          <h1 class="titulo-pagina">Materias Asignadas</h1>
          <p class="descripcion-pagina">Selecciona una materia para registrar la asistencia o consultar su historial.</p>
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
            <div class="periodo-texto" style="display: flex; align-items: center; gap: 8px; margin-top: 2px;">
              <span>Periodo académico 2026 – 2027</span>
              <input
                type="date"
                v-model="fechaSeleccionada"
                @change="alCambiarFecha"
                title="Cambiar fecha del panel"
                style="border: 1px solid var(--color-borde, #d0d7de); border-radius: 6px; padding: 2px 6px; font-size: 0.78rem; color: var(--color-texto-principal); background: #fff; cursor: pointer;"
              >
            </div>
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

      <!-- Resumen numérico -->
      <div class="cuadricula-resumen">
        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Materias asignadas</div>
            <div class="valor-resumen">04</div>
          </div>
          <div class="icono-resumen">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Estudiantes en total</div>
            <div class="valor-resumen">05</div>
          </div>
          <div class="icono-resumen">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Clases para hoy</div>
            <div class="valor-resumen">{{ String(clasesParaHoy).padStart(2, '0') }}</div>
          </div>
          <div class="icono-resumen">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
              <path d="m9 16 2 2 4-4"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Sección de cursos -->
      <div class="subcabecera-cursos">
        <h2 class="titulo-seccion">Tus cursos este periodo</h2>
        <span class="conteo-materias">{{ materias.length }} materias asignadas</span>
      </div>

      <div class="cuadricula-materias">
        <div v-for="materia in materias" :key="materia.codigo" class="tarjeta-materia">
          <div>
            <div class="cabecera-tarjeta-materia">
              <span class="codigo-materia">{{ materia.codigo }}</span>
              <span class="insignia-horario" :class="materia.esHoy ? 'hoy' : 'proxima'">
                {{ materia.etiquetaHorario }}
              </span>
            </div>
            <h3 class="nombre-materia">{{ materia.nombre }}</h3>
            <p class="paralelo-estudiantes">{{ materia.paralelo }} · {{ materia.estudiantes }}</p>

            <div class="detalles-materia">
              <div class="item-detalle">
                <svg class="icono-detalle" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>{{ materia.horario }}</span>
              </div>
              <div class="item-detalle">
                <svg class="icono-detalle" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>{{ materia.aula }}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="boton-tomar-asistencia"
            :disabled="!materia.esHoy"
            :style="!materia.esHoy ? 'opacity: 0.5; cursor: not-allowed; background: #94a3b8;' : ''"
            :title="materia.esHoy ? 'Tomar asistencia' : 'Solo disponible en el día de clase'"
            @click="tomarAsistencia(materia)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
              <path d="m9 14 2 2 4-4"/>
            </svg>
            <span>{{ materia.esHoy ? 'Tomar Asistencia' : 'Sin clase hoy' }}</span>
          </button>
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
        <span>Recuerda guardar la asistencia al finalizar cada clase. Podrás revisarla en el historial del curso.</span>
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
import { useRouter } from 'vue-router'
import { storageService } from '../services/storage'
import { verificarFeriadoManta } from '../services/holidaysMapService'
import '../../css/docente-panel.css'

const router = useRouter()

const sesion = storageService.obtenerSesion()
const nombreDocente = computed(() => sesion?.nombre || 'Prof. Arturo Vera')

const fechaSeleccionada = ref(storageService.obtenerFechaSistema())
const feriadoActual = ref(null)

async function consultarFeriado() {
  feriadoActual.value = await verificarFeriadoManta(fechaSeleccionada.value)
}

function alCambiarFecha() {
  storageService.guardarFechaSistema(fechaSeleccionada.value)
  consultarFeriado()
}

onMounted(() => {
  consultarFeriado()
})

const NOMBRES_DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']

const MATERIAS_BASE = [
  {
    codigo: 'MAT-201',
    nombre: 'Matemática II',
    paralelo: 'Paralelo A',
    estudiantes: '5 estudiantes',
    horario: 'Martes y jueves · 08:00 – 10:00',
    aula: 'Aula B-204',
    diasSemana: [2, 4]
  },
  {
    codigo: 'FIS-102',
    nombre: 'Física I',
    paralelo: 'Paralelo B',
    estudiantes: '05 estudiantes',
    horario: 'Martes y viernes · 10:00 – 12:00',
    aula: 'Aula B-108',
    diasSemana: [2, 5]
  },
  {
    codigo: 'INF-101',
    nombre: 'Programación I',
    paralelo: 'Paralelo A',
    estudiantes: '05 estudiantes',
    horario: 'Lunes y miércoles · 14:00 – 16:00',
    aula: 'Laboratorio 3',
    diasSemana: [1, 3]
  },
  {
    codigo: 'EST-203',
    nombre: 'Estadística Aplicada',
    paralelo: 'Paralelo C',
    estudiantes: '05 estudiantes',
    horario: 'Miércoles y viernes · 08:00 – 10:00',
    aula: 'Aula C-302',
    diasSemana: [3, 5]
  }
]

const materias = computed(() => {
  const [anio, mes, dia] = fechaSeleccionada.value.split('-').map(Number)
  const diaActual = new Date(anio, mes - 1, dia).getDay()

  return MATERIAS_BASE.map(m => {
    const esHoy = m.diasSemana.includes(diaActual)
    let etiquetaHorario = 'Clase hoy'
    if (!esHoy) {
      const proximoDia =
        m.diasSemana.find(d => d > diaActual) ?? m.diasSemana[0]
      etiquetaHorario = `Próxima clase: ${NOMBRES_DIAS[proximoDia]}`
    }
    return {
      ...m,
      esHoy,
      etiquetaHorario
    }
  })
})

const clasesParaHoy = computed(() => materias.value.filter(m => m.esHoy).length)

function tomarAsistencia(materia) {
  if (!materia.esHoy) return
  router.push({
    path: '/docente-toma-lista',
    query: { codigo: materia.codigo, materia: materia.nombre }
  })
}

function cerrarSesion() {
  if (confirm('¿Deseas cerrar la sesión actual de docente?')) {
    storageService.cerrarSesion()
    router.push('/login')
  }
}
</script>
