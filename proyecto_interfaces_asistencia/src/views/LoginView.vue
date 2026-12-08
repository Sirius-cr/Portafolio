<template>
  <div class="cuerpo-login">
    <!-- Cabecera de la interfaz de Login -->
    <header class="cabecera-login">
      <div class="cabecera-logo">
        <div class="icono-logo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c3 3 9 3 12 0v-5"/>
          </svg>
        </div>
        <span>Aula <span class="separador">·</span> <span class="texto-asistencia">Asistencia</span></span>
      </div>
      <div>
        <a href="#" class="enlace-acceso-institucional" @click.prevent>Acceso institucional</a>
      </div>
    </header>

    <!-- Contenedor central -->
    <main class="contenedor-login">
      <div class="tarjeta-login">
        <!-- Ícono de candado superior -->
        <div class="icono-candado-superior">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>

        <h1 class="titulo-login">Iniciar sesión</h1>
        <p class="subtitulo-login">Accede a tus materias y registra la asistencia de tus estudiantes.</p>

        <!-- Alerta de Credenciales Incorrectas -->
        <div class="alerta-error-login" :class="{ visible: errorVisible }" role="alert">
          <div class="icono-alerta-error">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div>
            <div class="titulo-alerta-error">{{ tituloError }}</div>
            <div class="mensaje-alerta-error">{{ mensajeError }}</div>
          </div>
        </div>

        <!-- Formulario de inicio de sesión -->
        <form @submit.prevent="iniciarSesion" novalidate>
          <!-- Campo Correo Institucional -->
          <div class="grupo-formulario">
            <label for="campo-usuario" class="etiqueta-formulario">Correo institucional</label>
            <div class="contenedor-input-icono">
              <input
                ref="inputUsuario"
                v-model="correo"
                type="email"
                id="campo-usuario"
                name="correo"
                class="input-login"
                :class="{ 'con-error': errorUsuario }"
                placeholder="Ingresa tu correo institucional (@uleam.edu.ec)"
                autocomplete="email"
                @input="ocultarError"
              >
              <div class="icono-input-derecha">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Campo Contraseña -->
          <div class="grupo-formulario">
            <label for="campo-contrasena" class="etiqueta-formulario">Contraseña</label>
            <div class="contenedor-input-icono">
              <input
                ref="inputContrasena"
                v-model="contrasena"
                :type="mostrarContrasena ? 'text' : 'password'"
                id="campo-contrasena"
                name="contrasena"
                class="input-login"
                :class="{ 'con-error': errorContrasena }"
                placeholder="Ingresa tu contraseña"
                autocomplete="current-password"
                @input="ocultarError"
              >
              <button
                type="button"
                class="icono-input-derecha"
                title="Mostrar/ocultar contraseña"
                :aria-label="mostrarContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'"
                @click="mostrarContrasena = !mostrarContrasena"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Botón Iniciar Sesión -->
          <button type="submit" class="boton-enviar-login">
            <span>&rarr;</span> Iniciar sesión
          </button>

          <a href="#" class="enlace-olvido-contrasena" @click.prevent>¿Olvidaste tu contraseña?</a>

          <!-- Pie de la tarjeta -->
          <div class="pie-tarjeta-institucional">
            <svg class="icono-seguridad" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span>Utiliza las credenciales de tu cuenta institucional.</span>
          </div>
        </form>
      </div>
    </main>

    <!-- Pie de página institucional -->
    <footer class="pie-pagina-principal">
      <div>Aula <span class="separador">·</span> Sistema de asistencia académica</div>
      <div>Periodo octubre 2026 – febrero 2027</div>
      <div><a href="#" @click.prevent>Ayuda y soporte</a></div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { storageService } from '../services/storage'
import '../../css/login.css'

const router = useRouter()

const correo = ref('')
const contrasena = ref('')
const mostrarContrasena = ref(false)

const errorVisible = ref(false)
const tituloError = ref('Credenciales incorrectas')
const mensajeError = ref('')
const errorUsuario = ref(false)
const errorContrasena = ref(false)

const inputUsuario = ref(null)
const inputContrasena = ref(null)

const cuentasValidas = [
  {
    usuario: 'arturo.vera',
    nombre: 'Prof. Arturo Vera',
    correo: 'arturo.vera@uleam.edu.ec',
    correosValidos: ['arturo.vera@uleam.edu.ec', 'arturo.vera@live.uleam.edu.ec'],
    contrasena: 'docente123',
    rol: 'docente',
    rutaRedireccion: '/docente-panel'
  },
  {
    usuario: 'carlos.basurto',
    nombre: 'Carlos Basurto Vera',
    correo: 'carlos.basurto@live.uleam.edu.ec',
    correosValidos: ['carlos.basurto@live.uleam.edu.ec', 'carlos.basurto@uleam.edu.ec'],
    contrasena: 'estudiante123',
    rol: 'estudiante',
    rutaRedireccion: '/estudiante-panel'
  },
  {
    usuario: 'george.quintero',
    nombre: 'Quintero Velásquez George Smith',
    correo: 'george.quintero@live.uleam.edu.ec',
    correosValidos: ['george.quintero@live.uleam.edu.ec', 'george.quintero@uleam.edu.ec'],
    contrasena: 'george123',
    rol: 'estudiante',
    rutaRedireccion: '/estudiante-panel'
  },
  {
    usuario: 'coordinacion',
    nombre: 'Coordinación Académica',
    correo: 'coordinacion@uleam.edu.ec',
    correosValidos: ['coordinacion@uleam.edu.ec', 'coordinacion@live.uleam.edu.ec'],
    contrasena: 'coord123',
    rol: 'coordinacion',
    rutaRedireccion: '/coordinacion-justificaciones'
  }
]

// Expresiones regulares para validación del Login
const regexEmailEstructura = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const regexCorreoInstitucional = /^[a-zA-Z0-9._%+-]+@(?:[a-zA-Z0-9-]+\.)*(?:uleam\.edu\.ec|edu\.ec|edu)$/i
const regexContrasena = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{6,}$/

function mostrarError(titulo, detalle) {
  tituloError.value = titulo
  mensajeError.value = detalle
  errorVisible.value = true
}

function ocultarError() {
  errorVisible.value = false
  errorUsuario.value = false
  errorContrasena.value = false
}

function iniciarSesion() {
  const valorCorreo = correo.value.trim()
  const valorContrasena = contrasena.value.trim()

  if (valorCorreo === '') {
    errorUsuario.value = true
    inputUsuario.value?.focus()
    mostrarError('Campo requerido', 'Por favor ingresa tu correo institucional.')
    return
  }

  if (valorContrasena === '') {
    errorContrasena.value = true
    inputContrasena.value?.focus()
    mostrarError('Campo requerido', 'Por favor ingresa tu contraseña institucional.')
    return
  }

  if (!regexEmailEstructura.test(valorCorreo)) {
    errorUsuario.value = true
    inputUsuario.value?.focus()
    mostrarError(
      'Formato de correo inválido',
      'Por favor ingresa un formato de correo electrónico válido (ejemplo: usuario@live.uleam.edu.ec).'
    )
    return
  }

  if (!regexCorreoInstitucional.test(valorCorreo)) {
    errorUsuario.value = true
    inputUsuario.value?.focus()
    mostrarError(
      'Correo no institucional',
      'Debes ingresar tu correo institucional universitario (dominio @uleam.edu.ec o @live.uleam.edu.ec).'
    )
    return
  }

  if (!regexContrasena.test(valorContrasena)) {
    errorContrasena.value = true
    inputContrasena.value?.focus()
    mostrarError(
      'Formato de contraseña inválido',
      'La contraseña debe contener al menos 6 caracteres e incluir letras y números.'
    )
    return
  }

  const valorCorreoLower = valorCorreo.toLowerCase()
  const cuentaEncontrada = cuentasValidas.find(cuenta => {
    const coincideCorreo =
      cuenta.correo.toLowerCase() === valorCorreoLower ||
      (cuenta.correosValidos && cuenta.correosValidos.some(c => c.toLowerCase() === valorCorreoLower)) ||
      cuenta.usuario.toLowerCase() === valorCorreoLower.split('@')[0]
    return coincideCorreo && cuenta.contrasena === valorContrasena
  })

  if (cuentaEncontrada) {
    ocultarError()
    storageService.guardarSesion({
      usuario: cuentaEncontrada.usuario,
      nombre: cuentaEncontrada.nombre,
      correo: valorCorreoLower,
      rol: cuentaEncontrada.rol,
      fechaInicio: new Date().toISOString()
    })
    router.push(cuentaEncontrada.rutaRedireccion)
  } else {
    errorUsuario.value = true
    errorContrasena.value = true
    mostrarError(
      'Credenciales incorrectas',
      'El correo institucional o la contraseña que ingresaste no son correctos. Revisa tus datos e inténtalo de nuevo.'
    )
  }
}
</script>
