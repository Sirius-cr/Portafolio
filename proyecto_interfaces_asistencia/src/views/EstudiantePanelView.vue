<template>
  <div>
    <!-- Cabecera del Panel de Estudiante -->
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
        <span class="etiqueta-modulo">Mi panel</span>
      </div>

      <div class="cabecera-usuario">
        <div class="info-usuario">
          <div class="nombre-usuario">{{ nombreEstudiante }}</div>
          <div class="rol-usuario">Estudiante · Ingeniería en TI · ULEAM</div>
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
          <div class="saludo-subtitulo">Buenos días, {{ nombreEstudiante.split(' ')[0] }}</div>
          <h1 class="titulo-pagina">Mi panel de asistencia</h1>
          <p class="descripcion-pagina">Consulta tu asistencia y revisa tus materias del semestre actual.</p>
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

      <!-- Subsección: Tu asistencia en números -->
      <div class="seccion-subtitulo-conteo">
        <h2 class="titulo-resumen-asistencia">Tu asistencia en números</h2>
        <span class="periodo-resumen">{{ totalClases }} clases registradas · Del 1 al 6 de octubre de 2026</span>
      </div>

      <!-- 3 Tarjetas de resumen del estudiante -->
      <div class="cuadricula-resumen">
        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Total de Asistencias</div>
            <div class="valor-resumen" style="color: var(--color-primario);">{{ pad2(totalAsistencias) }}</div>
            <div style="font-size: 0.78rem; color: var(--color-texto-secundario); margin-top: 4px;">Registros como presente o justificado</div>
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

        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Total de Atrasos</div>
            <div class="valor-resumen" style="color: var(--color-atraso);">{{ pad2(totalAtrasos) }}</div>
            <div style="font-size: 0.78rem; color: var(--color-texto-secundario); margin-top: 4px;">Llegada fuera de horario</div>
          </div>
          <div class="icono-resumen" style="color: var(--color-atraso);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
        </div>

        <div class="tarjeta-resumen">
          <div>
            <div class="etiqueta-resumen">Total de Faltas</div>
            <div class="valor-resumen" style="color: var(--color-falta);">{{ pad2(totalFaltas) }}</div>
            <div style="font-size: 0.78rem; color: var(--color-texto-secundario); margin-top: 4px;">{{ totalFaltas > 0 ? 'Pendiente de justificar' : 'Sin faltas pendientes' }}</div>
          </div>
          <div class="icono-resumen" style="color: var(--color-falta);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
              <line x1="12" y1="14" x2="12" y2="14"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Sección de materias del estudiante -->
      <div class="subcabecera-cursos" style="margin-top: 10px;">
        <h2 class="titulo-seccion">Mis materias matriculadas</h2>
        <span class="conteo-materias">4 materias · Segundo semestre</span>
      </div>

      <div class="cuadricula-materias">
        <div v-for="materia in materias" :key="materia.codigo" class="tarjeta-materia-estudiante">
          <div>
            <div class="cabecera-materia-estudiante">
              <span class="codigo-materia">{{ materia.codigo }}</span>
              <span class="insignia-horario" :class="materia.esHoy ? 'hoy' : 'proxima'">
                {{ materia.etiquetaHorario }}
              </span>
            </div>
            <h3 class="nombre-materia">{{ materia.nombre }}</h3>
            <p class="profesor-materia">{{ materia.profesor }}</p>

            <div class="horario-materia-estudiante">
              <svg class="icono-detalle" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>{{ materia.horario }}</span>
            </div>

            <div class="bloque-porcentaje">
              <div class="cabecera-porcentaje">
                <span class="etiqueta-asistencia">Asistencia registrada</span>
                <span class="valor-porcentaje" :class="{ bajo: materia.porcentaje < 75 }">{{ materia.porcentaje }}%</span>
              </div>
              <div class="barra-progreso-fondo">
                <div class="barra-progreso-relleno" :style="{ width: materia.porcentaje + '%' }"></div>
              </div>
              <div class="desglose-clases">{{ materia.desglose }}</div>
            </div>
          </div>

          <div class="pie-materia-estudiante">
            <span v-if="materia.faltasSinJustificar > 0" class="alerta-falta-materia">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {{ materia.faltasSinJustificar }} falta sin justificar
            </span>
            <span v-else class="estado-sin-faltas">Sin faltas registradas</span>

            <a href="#" class="enlace-ver-historial" @click.prevent="irHistorial(materia.codigo)">
              <span>Ver historial</span>
              <span>&rarr;</span>
            </a>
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
        <span>El porcentaje incluye presentes y atrasos sobre las clases registradas. Las faltas permanecen en el historial al solicitar un justificativo.</span>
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
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { storageService } from '../services/storage'
import '../../css/estudiante-panel.css'

const router = useRouter()
const sesion = storageService.obtenerSesion()
const nombreEstudiante = computed(() => sesion?.nombre || 'Carlos Basurto Vera')

const historial = storageService.obtenerHistorialEstudiante()

const NOMBRES_DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const DIAS_MATERIA = {
  'MAT-201': [2, 4],
  'FIS-102': [2, 5],
  'INF-101': [1, 3],
  'EST-203': [3, 5]
}

const materias = computed(() => {
  const [anio, mes, dia] = storageService.obtenerFechaSistema().split('-').map(Number)
  const diaActual = new Date(anio, mes - 1, dia).getDay()

  return Object.values(historial).map(m => {
    const dias = DIAS_MATERIA[m.codigo] || []
    const esHoy = dias.includes(diaActual)
    let etiquetaHorario = 'Clase hoy'
    if (!esHoy && dias.length > 0) {
      const proximoDia = dias.find(d => d > diaActual) ?? dias[0]
      etiquetaHorario = `Próxima clase: ${NOMBRES_DIAS[proximoDia]}`
    }
    return {
      codigo: m.codigo,
      nombre: m.nombre,
      profesor: m.docente,
      horario: m.horario,
      etiquetaHorario,
      esHoy,
      porcentaje: m.porcentaje,
      desglose: `${m.presentes} presente · ${m.atrasos} atrasos · ${m.faltas} falta / ${m.clases} clases`,
      faltasSinJustificar: m.faltas
    }
  })
})

const totalClases = computed(() => Object.values(historial).reduce((acc, m) => acc + m.clases, 0))
const totalAsistencias = computed(() => Object.values(historial).reduce((acc, m) => acc + m.presentes, 0))
const totalAtrasos = computed(() => Object.values(historial).reduce((acc, m) => acc + m.atrasos, 0))
const totalFaltas = computed(() => Object.values(historial).reduce((acc, m) => acc + m.faltas, 0))

function pad2(n) {
  return String(n).padStart(2, '0')
}

function irHistorial(codigoMateria) {
  storageService.guardarMateriaHistorial(codigoMateria)
  router.push('/estudiante-historial')
}

function cerrarSesion() {
  if (confirm('¿Deseas cerrar tu sesión como estudiante?')) {
    storageService.cerrarSesion()
    router.push('/login')
  }
}
</script>
