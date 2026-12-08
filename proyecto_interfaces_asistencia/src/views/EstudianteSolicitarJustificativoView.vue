<template>
  <div>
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

    <main class="contenedor-principal">
      <nav class="migajas-pan" aria-label="Ruta de navegación">
        <router-link to="/estudiante-panel">
          <span>&larr;</span> Volver al panel
        </router-link>
        <span class="separador">/</span>
        <router-link to="/estudiante-historial">Historial y justificativos</router-link>
        <span class="separador">/</span>
        <span style="color: var(--color-texto-principal); font-weight: 600;">Nueva solicitud</span>
      </nav>

      <div class="seccion-encabezado">
        <div>
          <h1 class="titulo-pagina">Solicitar justificación</h1>
          <p class="descripcion-pagina">Completa el formulario y adjunta un respaldo para que tu docente revise la falta.</p>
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

      <div class="cuadricula-formulario-justificacion">
        <!-- Columna Izquierda: Formulario -->
        <div class="tarjeta-formulario-solicitud">
          <div class="cabecera-tarjeta-formulario">
            <h2 class="titulo-datos-solicitud">Datos de la solicitud</h2>
            <span class="texto-campos-obligatorios">* Campos obligatorios</span>
          </div>

          <div class="ficha-estudiante-solicitante">
            <div class="etiqueta-pequena">ESTUDIANTE</div>
            <div class="nombre-completo">{{ nombreEstudiante }}</div>
            <div class="carrera-detalle">Ingeniería en TI · ULEAM · Segundo semestre · Paralelo A</div>
          </div>

          <div v-if="!tieneFaltaPorJustificar" class="tarjeta-alerta-permanencia" style="margin-bottom: 16px;">
            <div class="icono-alerta">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div>
              <div class="titulo-alerta">No hay faltas pendientes por justificar</div>
              <div class="texto-alerta">
                Esta materia no tiene faltas sin justificar (ya fue justificada o se encuentra en revisión).
              </div>
            </div>
          </div>

          <form v-if="tieneFaltaPorJustificar" @submit.prevent="enviarSolicitud" novalidate>
            <div class="fila-dos-campos">
              <div>
                <label class="etiqueta-formulario">Materia *</label>
                <div class="contenedor-input-icono">
                  <input type="text" :value="`${materiaActual.nombre} · ${materiaActual.codigo}`" class="input-login campo-solo-lectura" readonly>
                  <div class="icono-input-derecha" style="cursor: default;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                </div>
                <div class="subtexto-campo">Jueves · 08:00 – 10:00 · Aula B-204 · Prof. Arturo Vera</div>
              </div>

              <div>
                <label for="campo-fecha-falta" class="etiqueta-formulario">Fecha de la falta *</label>
                <div class="contenedor-input-icono">
                  <input ref="inputFecha" v-model="fechaFalta" type="date" id="campo-fecha-falta" name="fecha_falta" class="input-login">
                </div>
                <div class="subtexto-campo">Solo se permite justificar faltas del mismo día o con un día de atraso (ayer).</div>
                <div v-if="feriadoDetectado" style="font-size: 0.78rem; color: var(--color-atraso); font-weight: 600; margin-top: 4px;">
                  Feriado detectado: {{ feriadoDetectado.nombre }} ({{ feriadoDetectado.tipo }})
                </div>
              </div>
            </div>

            <div class="grupo-formulario">
              <label for="campo-motivo" class="etiqueta-formulario">Motivo de la justificación *</label>
              <select ref="inputMotivo" id="campo-motivo" v-model="motivo" class="input-login" style="padding-right: 14px; cursor: pointer;">
                <option value="">Selecciona un motivo</option>
                <option value="Salud · Atención médica">Salud · Atención médica</option>
                <option value="Calamidad doméstica">Calamidad doméstica familiar</option>
                <option value="Trámite institucional">Trámite o representación institucional</option>
                <option value="Fuerza mayor">Fuerza mayor comprobable</option>
              </select>
            </div>

            <div class="grupo-formulario">
              <label for="campo-descripcion" class="etiqueta-formulario">Descripción *</label>
              <textarea
                ref="inputDescripcion"
                id="campo-descripcion"
                v-model="descripcion"
                class="textarea-justificacion"
                placeholder="Explica por qué no pudiste asistir a esta clase e incluye los detalles relevantes para la revisión."
              ></textarea>
            </div>

            <div class="grupo-formulario">
              <label class="etiqueta-formulario">Documento de respaldo *</label>
              <div
                class="zona-subida-archivo"
                :class="{ arrastrando: estaArrastrando }"
                @click="abrirSelectorArchivo"
                @dragover.prevent="estaArrastrando = true"
                @dragleave="estaArrastrando = false"
                @drop.prevent="manejarDrop"
              >
                <input ref="inputArchivo" type="file" accept=".pdf,.png,.jpg,.jpeg" style="display: none;" @change="manejarCambioArchivo">
                <div class="icono-subida">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                </div>
                <div class="texto-principal-subida">Arrastra tu documento aquí o selecciona un archivo</div>
                <div class="texto-formato-subida">PDF, JPG o PNG · Tamaño máximo: 5 MB</div>
                <button type="button" class="boton-seleccionar-archivo">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
                  </svg>
                  <span>Seleccionar archivo</span>
                </button>
              </div>

              <div class="vista-archivo-cargado" :class="{ visible: !!archivoSeleccionado }">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                  <span style="font-weight: 600; color: #065f46;">{{ nombreArchivoMostrado }}</span>
                </div>
                <button type="button" title="Quitar archivo" style="color: #991b1b; font-weight: 700;" @click.stop="quitarArchivo">&times;</button>
              </div>
            </div>

            <div class="pie-acciones-formulario">
              <span style="font-size: 0.82rem; color: var(--color-texto-secundario);">Revisa tus datos antes de enviar la solicitud.</span>
              <div style="display: flex; gap: 10px;">
                <button type="button" class="boton-secundario" @click="cancelarSolicitud">Cancelar</button>
                <button type="submit" class="boton-primario">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                  <span>Enviar solicitud</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        <!-- Columna Derecha -->
        <div class="columna-lateral-info">
          <div class="tarjeta-lateral">
            <div class="cabecera-tarjeta-lateral">
              <span class="titulo-tarjeta-lateral">Falta por justificar</span>
              <span class="insignia-estado falta">Falta</span>
            </div>
            <div style="font-size: 1.15rem; font-weight: 700; color: var(--color-texto-principal); margin-bottom: 2px;">Matemática II</div>
            <div style="font-size: 0.85rem; color: var(--color-texto-secundario); margin-bottom: 8px;">{{ fechaLateralTexto }}</div>
            <p style="font-size: 0.8rem; color: var(--color-texto-secundario);">No se ha presentado un justificativo para esta clase.</p>
          </div>

          <div class="tarjeta-lateral">
            <h3 class="titulo-tarjeta-lateral">Antes de enviar</h3>
            <ul class="lista-instrucciones-previas">
              <li class="item-instruccion">
                <span class="check-icono">✓</span>
                <div>
                  <span class="titulo-instruccion">Describe tu situación</span>
                  <span class="texto-instruccion">Selecciona el motivo y explica lo ocurrido el día de la falta.</span>
                </div>
              </li>
              <li class="item-instruccion">
                <span class="check-icono">✓</span>
                <div>
                  <span class="titulo-instruccion">Añade un documento legible</span>
                  <span class="texto-instruccion">Adjunta un certificado u otro respaldo que corresponda a la fecha indicada.</span>
                </div>
              </li>
              <li class="item-instruccion">
                <span class="check-icono">✓</span>
                <div>
                  <span class="titulo-instruccion">Consulta la respuesta</span>
                  <span class="texto-instruccion">Podrás revisar el resultado en Historial y justificativos.</span>
                </div>
              </li>
            </ul>
          </div>

          <div class="tarjeta-alerta-permanencia">
            <div class="icono-alerta">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div>
              <div class="titulo-alerta">La falta permanece en tu historial</div>
              <div class="texto-alerta">
                Enviar esta solicitud no cambia automáticamente tu asistencia. El docente revisará el motivo y el documento antes de registrar una respuesta.
              </div>
            </div>
          </div>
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
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { storageService } from '../services/storage'
import { verificarFeriadoManta } from '../services/holidaysMapService'
import '../../css/estudiante-solicitar-justificativo.css'

const router = useRouter()

const sesion = storageService.obtenerSesion()
const nombreEstudiante = computed(() => sesion?.nombre || 'Carlos Basurto Vera')

const historial = storageService.obtenerHistorialEstudiante()
const codigoMateriaActual = storageService.obtenerMateriaHistorial()
const materiaActual = historial[codigoMateriaActual] || historial['MAT-201']
const tieneFaltaPorJustificar = computed(() =>
  materiaActual.historialClases.some(c => c.estado === 'Falta' && c.accionJustificar)
)

const fechaFalta = ref(storageService.obtenerFechaSistema())
const feriadoDetectado = ref(null)

watch(
  fechaFalta,
  async nuevaFecha => {
    feriadoDetectado.value = await verificarFeriadoManta(nuevaFecha)
  },
  { immediate: true }
)
const motivo = ref('Salud · Atención médica')
const descripcion = ref(
  'El 1 de octubre no pude asistir a Matemática II por una consulta médica y reposo indicado ese día. Adjunto el certificado médico como respaldo de mi inasistencia.'
)
const archivoSeleccionado = ref({
  name: 'certificado_medico_01oct2026.pdf',
  size: 248 * 1024,
  type: 'application/pdf'
})
const estaArrastrando = ref(false)

const inputFecha = ref(null)
const inputMotivo = ref(null)
const inputDescripcion = ref(null)
const inputArchivo = ref(null)

// Expresiones regulares para validar formato de fecha (YYYY-MM-DD) y descripción mínima legible
const regexFechaISO = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/
const regexArchivoPermitido = /\.(pdf|jpe?g|png)$/i

function formatearFechaTexto(fechaStr) {
  if (!fechaStr) return ''
  const partes = fechaStr.split('-')
  if (partes.length === 3) {
    const fecha = new Date(parseInt(partes[0], 10), parseInt(partes[1], 10) - 1, parseInt(partes[2], 10))
    return fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
  }
  return fechaStr
}

const fechaLateralTexto = computed(() => formatearFechaTexto(fechaFalta.value) || '1 de octubre de 2026')

const nombreArchivoMostrado = computed(() => {
  if (!archivoSeleccionado.value) return ''
  const kb = (archivoSeleccionado.value.size / 1024).toFixed(1)
  return `${archivoSeleccionado.value.name} (${kb} KB)`
})

function validarFechaFaltaUnDiaAnterior(valorFecha) {
  if (!regexFechaISO.test(valorFecha)) return false

  const partes = valorFecha.split('-')
  const fechaObj = new Date(parseInt(partes[0], 10), parseInt(partes[1], 10) - 1, parseInt(partes[2], 10))
  if (isNaN(fechaObj.getTime())) return false
  fechaObj.setHours(0, 0, 0, 0)

  const [anioSis, mesSis, diaSis] = storageService.obtenerFechaSistema().split('-').map(Number)
  const fechaSistema = new Date(anioSis, mesSis - 1, diaSis)
  fechaSistema.setHours(0, 0, 0, 0)

  const msPorDia = 24 * 60 * 60 * 1000
  const difDiasSistema = Math.round((fechaSistema.getTime() - fechaObj.getTime()) / msPorDia)

  return difDiasSistema === 0 || difDiasSistema === 1
}

function abrirSelectorArchivo() {
  inputArchivo.value?.click()
}

const archivoDataUrl = ref('')

function procesarArchivo(archivo) {
  const tiposPermitidos = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png']
  const limiteTamanoBytes = 5 * 1024 * 1024

  if (!tiposPermitidos.includes(archivo.type) && !regexArchivoPermitido.test(archivo.name)) {
    alert('Formato no permitido. Solo se aceptan documentos PDF o imágenes JPG/PNG.')
    if (inputArchivo.value) inputArchivo.value.value = ''
    archivoSeleccionado.value = null
    return
  }

  if (archivo.size > limiteTamanoBytes) {
    alert('El archivo supera el tamaño máximo permitido de 5 MB.')
    if (inputArchivo.value) inputArchivo.value.value = ''
    archivoSeleccionado.value = null
    return
  }

  archivoSeleccionado.value = archivo
  const reader = new FileReader()
  reader.onload = e => {
    archivoDataUrl.value = e.target?.result || ''
  }
  reader.readAsDataURL(archivo)
}

function manejarCambioArchivo(evento) {
  if (evento.target.files.length > 0) {
    procesarArchivo(evento.target.files[0])
  }
}

function manejarDrop(evento) {
  estaArrastrando.value = false
  if (evento.dataTransfer.files.length > 0) {
    procesarArchivo(evento.dataTransfer.files[0])
  }
}

function quitarArchivo() {
  if (inputArchivo.value) inputArchivo.value.value = ''
  archivoSeleccionado.value = null
}

function enviarSolicitud() {
  if (!tieneFaltaPorJustificar.value) {
    alert('Esta materia no tiene faltas pendientes por justificar.')
    return
  }

  const valorFecha = fechaFalta.value.trim()
  const valorMotivo = motivo.value.trim()
  const valorDescripcion = descripcion.value.trim()

  if (valorFecha === '') {
    alert('Por favor ingresa o selecciona la fecha de la falta.')
    inputFecha.value?.focus()
    return
  }

  if (!validarFechaFaltaUnDiaAnterior(valorFecha)) {
    const fechaTexto = formatearFechaTexto(valorFecha) || valorFecha
    alert(
      'No es posible enviar la solicitud:\n\n' +
        'El sistema solo permite al estudiante justificar faltas del mismo día o con un día de atraso (ayer).\n\n' +
        `La fecha indicada (${fechaTexto}) no cumple con esta condición.`
    )
    inputFecha.value?.focus()
    return
  }

  if (valorMotivo === '') {
    alert('Por favor selecciona un motivo para la justificación.')
    inputMotivo.value?.focus()
    return
  }

  if (valorDescripcion === '') {
    alert('Por favor escribe una descripción explicando el motivo de tu falta.')
    inputDescripcion.value?.focus()
    return
  }

  if (valorDescripcion.length < 15) {
    alert('Por favor detalla un poco más tu explicación (mínimo 15 caracteres).')
    inputDescripcion.value?.focus()
    return
  }

  if (!archivoSeleccionado.value) {
    alert('Es obligatorio adjuntar un documento de respaldo (certificado médico u otro comprobante).')
    return
  }

  const fechaLarga = formatearFechaTexto(valorFecha)
  storageService.agregarSolicitud({
    estudiante: nombreEstudiante.value,
    carrera: 'Ingeniería en TI · Segundo semestre',
    fechaEnvio: `Enviada el ${new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}`,
    materia: materiaActual.nombre,
    codigoMateria: materiaActual.codigo,
    paralelo: 'Paralelo A',
    docente: materiaActual.docente.split(' · ')[0] || 'Prof. Arturo Vera',
    aula: 'Aula B-204',
    fechaFalta: valorFecha,
    fechaFaltaLarga: fechaLarga,
    horario: 'Jueves · 08:00 – 10:00',
    motivo: valorMotivo,
    descripcion: valorDescripcion,
    archivo: archivoSeleccionado.value.name,
    archivoTamano: `${Math.round(archivoSeleccionado.value.size / 1024)} KB`,
    archivoDataUrl: archivoDataUrl.value
  })

  alert(
    "¡Solicitud enviada con éxito!\n\nTu justificativo ha sido registrado en el sistema y se encuentra en estado 'Pendiente' para revisión docente y de coordinación."
  )
  router.push('/estudiante-historial')
}

function cancelarSolicitud() {
  if (confirm('¿Estás seguro de cancelar la solicitud? Se perderán los datos ingresados.')) {
    router.push('/estudiante-historial')
  }
}

function cerrarSesion() {
  storageService.cerrarSesion()
  router.push('/login')
}
</script>
