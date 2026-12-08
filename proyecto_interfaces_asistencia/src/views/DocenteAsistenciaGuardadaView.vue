<template>
  <div>
    <!-- Cabecera de Pase de Lista -->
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
        <span class="etiqueta-modulo">Pase de lista</span>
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

    <!-- Contenido principal -->
    <main class="contenedor-principal">
      <nav class="migajas-pan" aria-label="Ruta de navegación">
        <router-link to="/docente-panel">
          <span>&larr;</span> Volver al panel
        </router-link>
        <span class="separador">/</span>
        <span>{{ registro.nombreMateria }}</span>
        <span class="separador">/</span>
        <span style="color: var(--color-texto-principal); font-weight: 600;">Registro guardado</span>
      </nav>

      <div class="contenedor-exito">
        <div class="icono-circulo-exito">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>

        <div class="insignia-completado">Registro completado</div>

        <h1 class="titulo-exito-guardado">Asistencia guardada correctamente</h1>
        <p class="subtitulo-exito-guardado">Los estados de los {{ registro.total }} estudiantes se han registrado para esta clase.</p>

        <!-- Tarjeta resumen -->
        <div class="tarjeta-resumen-guardado">
          <div class="fila-materia-horario">
            <div>
              <div class="nombre-materia-guardada">{{ registro.nombreMateria }}</div>
              <div class="detalle-materia-guardada">{{ registro.codigoMateria }} · Paralelo A · Aula B-204</div>
            </div>
            <div class="fecha-materia-guardada">
            <div class="fecha-texto">{{ storageService.formatearFechaLarga(storageService.obtenerFechaSistema()) }}</div>
              <div class="horario-texto">Martes · 08:00 – 10:00</div>
            </div>
          </div>

          <!-- 4 Métricas -->
          <div class="cuadricula-metricas-guardadas">
            <div class="item-metrica-guardada total">
              <div class="numero-metrica">{{ pad2(registro.total) }}</div>
              <div class="etiqueta-metrica">Estudiantes</div>
            </div>

            <div class="item-metrica-guardada presente">
              <div class="numero-metrica">{{ pad2(registro.presentes) }}</div>
              <div class="etiqueta-metrica">Presentes</div>
            </div>

            <div class="item-metrica-guardada ausente">
              <div class="numero-metrica">{{ pad2(registro.ausentes) }}</div>
              <div class="etiqueta-metrica">Ausente</div>
            </div>

            <div class="item-metrica-guardada atraso">
              <div class="numero-metrica">{{ pad2(registro.atrasados) }}</div>
              <div class="etiqueta-metrica">Atrasado</div>
            </div>
          </div>
        </div>

        <!-- Botón de regreso -->
        <button type="button" class="boton-regresar-panel" @click="router.push('/docente-panel')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7"/>
            <rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/>
            <rect x="3" y="14" width="7" height="7"/>
          </svg>
          <span>Regresar al panel</span>
        </button>

        <div class="nota-pie-registro">
          Registrado por Prof. Arturo Vera · Disponible en el historial del curso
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
import { useRouter } from 'vue-router'
import { storageService } from '../services/storage'
import '../../css/docente-asistencia-guardada.css'

const router = useRouter()
const registro = storageService.obtenerUltimoRegistroAsistencia()

function pad2(n) {
  return String(n).padStart(2, '0')
}

function cerrarSesion() {
  storageService.cerrarSesion()
  router.push('/login')
}
</script>
