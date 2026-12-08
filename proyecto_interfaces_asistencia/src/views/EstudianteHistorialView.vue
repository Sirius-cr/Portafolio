<template>
  <div>
    <!-- Cabecera de Historial -->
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
        <span class="etiqueta-modulo">Historial y justificativos</span>
      </div>

      <div class="cabecera-usuario">
        <div class="info-usuario">
          <div class="nombre-usuario">{{ nombreEstudiante }}</div>
          <div class="rol-usuario">Estudiante · Ingeniería en TI · ULEAM</div>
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
        <router-link to="/estudiante-panel">
          <span>&larr;</span> Volver al panel
        </router-link>
        <span class="separador">/</span>
        <span style="color: var(--color-texto-principal); font-weight: 600;">Historial y justificativos</span>
      </nav>

      <div class="seccion-encabezado">
        <div>
          <h1 class="titulo-pagina">Mi historial de asistencia</h1>
          <p class="descripcion-pagina">Revisa el registro de tus clases y solicita la justificación de una falta.</p>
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

      <!-- Tarjeta superior con selector de materia e indicadores -->
      <div class="tarjeta-materia-seleccionada">
        <div class="fila-selector-materia">
          <div class="selector-materia-contenedor">
            <label for="selector-materia">Selecciona una materia</label>
            <select id="selector-materia" v-model="codigoSeleccionado" class="select-materia" @change="guardarMateriaSeleccionada">
              <option value="MAT-201">Matemática II · MAT-201</option>
              <option value="FIS-102">Física I · FIS-102</option>
              <option value="INF-101">Programación I · INF-101</option>
              <option value="EST-203">Estadística Aplicada · EST-203</option>
            </select>
          </div>

          <div class="info-docente-materia">
            <div class="docente-nombre">{{ datosMateria.docente }}</div>
            <div class="docente-horario">{{ datosMateria.horario }}</div>
          </div>

          <div class="registros-semestre-bloque">
            <div class="etiqueta-semestre">REGISTROS DEL SEMESTRE</div>
            <div class="rango-fechas">Hasta {{ storageService.formatearFechaLarga(storageService.obtenerFechaSistema()) }}</div>
          </div>
        </div>

        <div class="fila-metricas-materia">
          <div class="bloque-metrica-porcentaje">
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--color-texto-secundario);">
              <span>Asistencia de la materia</span>
              <span class="porcentaje-texto">{{ datosMateria.porcentaje }}%</span>
            </div>
            <div class="barra-progreso-fondo">
              <div class="barra-progreso-relleno" :style="{ width: datosMateria.porcentaje + '%' }"></div>
            </div>
          </div>

          <div class="item-metrica-pequena">
            <div class="valor" style="color: var(--color-texto-principal);">{{ pad2(datosMateria.clases) }}</div>
            <div class="etiqueta">Clases registradas</div>
          </div>

          <div class="item-metrica-pequena">
            <div class="valor" style="color: var(--color-presente);">{{ pad2(datosMateria.presentes) }}</div>
            <div class="etiqueta">Presente</div>
          </div>

          <div class="item-metrica-pequena">
            <div class="valor" style="color: var(--color-texto-principal);">{{ pad2(datosMateria.atrasos) }}</div>
            <div class="etiqueta">Atrasos</div>
          </div>

          <div class="item-metrica-pequena">
            <div class="valor" style="color: var(--color-falta);">{{ pad2(datosMateria.faltas) }}</div>
            <div class="etiqueta">Falta</div>
          </div>
        </div>
      </div>

      <!-- Sección de Registro de clases -->
      <div class="cabecera-registro-clases">
        <div>
          <h2 style="font-size: 1.2rem; font-weight: 700;">Registro de clases · {{ datosMateria.nombre }}</h2>
          <p style="font-size: 0.85rem; color: var(--color-texto-secundario);">Todas las clases registradas desde el inicio del semestre.</p>
        </div>

        <router-link v-if="datosMateria.tieneFaltaSinJustificar" to="/estudiante-solicitar-justificativo" class="boton-solicitar-justificativo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="12" y1="18" x2="12" y2="12"/>
            <line x1="9" y1="15" x2="15" y2="15"/>
          </svg>
          <span>Solicitar Justificativo</span>
        </router-link>
      </div>

      <div class="contenedor-tabla">
        <table class="tabla-asistencia">
          <thead>
            <tr>
              <th style="width: 220px;">FECHA</th>
              <th style="width: 200px;">ESTADO DE ASISTENCIA</th>
              <th>OBSERVACIONES</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(clase, idx) in datosMateria.historialClases" :key="idx">
              <td>
                <div style="font-weight: 700;">{{ clase.fecha }}</div>
                <div style="font-size: 0.8rem; color: var(--color-texto-secundario);">{{ clase.horario }}</div>
              </td>
              <td>
                <span class="insignia-estado" :class="claseEstado(clase.estado)">{{ clase.estado }}</span>
              </td>
              <td>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span>{{ clase.observaciones }}</span>
                  <router-link v-if="clase.accionJustificar && esJustificable(clase.fecha)" to="/estudiante-solicitar-justificativo" class="enlace-por-justificar">
                    Por justificar
                  </router-link>
                  <span v-else-if="clase.accionJustificar" style="font-size: 0.82rem; color: var(--color-texto-secundario);">
                    Plazo vencido
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="pie-tabla-info">
          <span>Mostrando {{ datosMateria.historialClases.length }} de {{ datosMateria.historialClases.length }} clases · Más recientes primero</span>
          <span>Actualizado al {{ storageService.formatearFechaLarga(storageService.obtenerFechaSistema()) }}</span>
        </div>
      </div>

      <div class="fila-leyenda-estados">
        <div class="leyenda-badges">
          <span>Estados:</span>
          <span class="insignia-estado presente">Presente</span>
          <span class="insignia-estado atraso">Atraso</span>
          <span class="insignia-estado falta">Falta</span>
        </div>
        <div>
          <span>Asistencia = (presentes + atrasos) / clases registradas</span>
        </div>
      </div>

      <section class="seccion-mis-justificativos">
        <div class="cabecera-justificativos">
          <h2 style="font-size: 1.15rem; font-weight: 700;">Mis justificativos</h2>
          <span v-if="datosMateria.tieneFaltaSinJustificar" class="insignia-falta-sin-justificar">
            {{ datosMateria.faltas }} falta sin justificar
          </span>
        </div>
        <p style="font-size: 0.86rem; color: var(--color-texto-secundario);">
          {{ solicitudesEstudiante.length > 0 ? `Tienes ${solicitudesEstudiante.length} solicitud(es) registrada(s) para ${datosMateria.nombre}.` : `Aún no has enviado solicitudes para ${datosMateria.nombre}.` }}
        </p>

        <div v-if="solicitudesEstudiante.length > 0" style="margin-top: 12px; display: grid; gap: 10px;">
          <div
            v-for="sol in solicitudesEstudiante"
            :key="sol.id"
            style="border: 1px solid var(--color-borde); border-radius: 10px; padding: 12px 14px; background: #fff;"
          >
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
              <div>
                <strong>{{ sol.id }}</strong> · {{ sol.motivo }} ({{ sol.fechaFalta }})
              </div>
              <span
                class="insignia-estado"
                :class="sol.estado === 'Aceptada' ? 'presente' : sol.estado === 'Denegada' ? 'falta' : 'atraso'"
              >
                {{ sol.estado }}
              </span>
            </div>
            <div v-if="sol.observacion" style="font-size: 0.82rem; color: var(--color-texto-secundario); margin-top: 6px;">
              <strong>Observación de Coordinación:</strong> {{ sol.observacion }}
            </div>
          </div>
        </div>

        <div class="cuadricula-pasos-justificativo">
          <div class="tarjeta-paso">
            <div class="icono-paso">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div class="titulo-paso">Selecciona la fecha</div>
            <div class="descripcion-paso">Identifica la clase que deseas justificar en tu historial.</div>
          </div>

          <div class="tarjeta-paso">
            <div class="icono-paso">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
              </svg>
            </div>
            <div class="titulo-paso">Adjunta tu respaldo</div>
            <div class="descripcion-paso">Describe el motivo y añade un documento que lo sustente.</div>
          </div>

          <div class="tarjeta-paso">
            <div class="icono-paso">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
                <path d="m9 14 2 2 4-4"/>
              </svg>
            </div>
            <div class="titulo-paso">Consulta la revisión</div>
            <div class="descripcion-paso">El docente revisará tu solicitud y registrará su respuesta.</div>
          </div>
        </div>
      </section>

      <div class="aviso-informativo">
        <div class="icono-aviso">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
        </div>
        <span>Solicitar un justificativo no cambia automáticamente el estado de asistencia. La falta seguirá visible mientras se revisa la solicitud.</span>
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { storageService } from '../services/storage'
import '../../css/estudiante-historial.css'

const router = useRouter()

const sesion = storageService.obtenerSesion()
const nombreEstudiante = computed(() => sesion?.nombre || 'Carlos Basurto Vera')

const historialPorMateria = storageService.obtenerHistorialEstudiante()
const guardada = storageService.obtenerMateriaHistorial()
const codigoSeleccionado = ref(historialPorMateria[guardada] ? guardada : 'MAT-201')

const datosMateria = computed(() => historialPorMateria[codigoSeleccionado.value] || historialPorMateria['MAT-201'])

const solicitudesEstudiante = computed(() => {
  const primerApellido = nombreEstudiante.value.split(' ')[0].toLowerCase()
  return storageService
    .obtenerSolicitudes()
    .filter(s => s.codigoMateria === codigoSeleccionado.value && s.estudiante.toLowerCase().includes(primerApellido))
})

function guardarMateriaSeleccionada() {
  storageService.guardarMateriaHistorial(codigoSeleccionado.value)
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

function claseEstado(estado) {
  if (estado === 'Presente' || estado === 'Justificada') return 'presente'
  if (estado === 'Atraso') return 'atraso'
  return 'falta'
}

function esJustificable(fechaCorta) {
  if (!fechaCorta) return false
  const meses = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 }
  const partes = fechaCorta.trim().toLowerCase().split(/\s+/)
  if (partes.length !== 3) return false
  const dia = parseInt(partes[0], 10)
  const mes = meses[partes[1]]
  const anio = parseInt(partes[2], 10)
  if (isNaN(dia) || mes === undefined || isNaN(anio)) return false

  const fechaClase = new Date(anio, mes, dia)
  fechaClase.setHours(0, 0, 0, 0)

  const [aSis, mSis, dSis] = storageService.obtenerFechaSistema().split('-').map(Number)
  const fechaSistema = new Date(aSis, mSis - 1, dSis)
  fechaSistema.setHours(0, 0, 0, 0)

  const difDias = Math.round((fechaSistema.getTime() - fechaClase.getTime()) / (24 * 60 * 60 * 1000))
  return difDias === 0 || difDias === 1
}

function cerrarSesion() {
  storageService.cerrarSesion()
  router.push('/login')
}
</script>
