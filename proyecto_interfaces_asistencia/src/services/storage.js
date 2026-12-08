// Servicio centralizado de persistencia con localStorage para Aula Asistencia

const CLAVES = {
  SESION: 'aula_sesion_usuario',
  FECHA_SISTEMA: 'aula_fecha_sistema',
  ULTIMO_REGISTRO_ASISTENCIA: 'aula_ultimo_registro_asistencia',
  ASISTENCIA_MATERIA_PREFIJO: 'aula_asistencia_',
  MATERIA_HISTORIAL: 'aula_materia_historial',
  SOLICITUDES_JUSTIFICACION: 'aula_solicitudes_justificacion',
  HISTORIAL_ESTUDIANTE: 'aula_historial_estudiante'
}

const ESTUDIANTES_INICIALES = [
  { id: 1, cedula: '0105847236', nombres: 'Quintero Velásquez George Smith', estado: 'presente' },
  { id: 2, cedula: '1716284950', nombres: 'Basurto Vera Carlos Eduardo', estado: 'presente' },
  { id: 3, cedula: '0927351846', nombres: 'Coello Mendoza Joseph Alexander', estado: 'ausente' },
  { id: 4, cedula: '0106938274', nombres: 'Pilligua Saltos Michael Julean', estado: 'presente' },
  { id: 5, cedula: '1728493051', nombres: 'Torres Camacho Brayhan Jesus Daniel', estado: 'atraso' }
]

const SOLICITUDES_INICIALES = [
  {
    id: 'J-2026-006',
    estudiante: 'Carlos Basurto Vera',
    carrera: 'Ingeniería en TI · Segundo semestre',
    fechaEnvio: 'Enviada el 6 de octubre de 2026 · 09:15',
    materia: 'Matemática II',
    codigoMateria: 'MAT-201',
    paralelo: 'Paralelo A',
    docente: 'Prof. Arturo Vera',
    aula: 'Aula B-204',
    fechaFalta: '01 oct 2026',
    fechaFaltaLarga: '1 de octubre de 2026',
    horario: 'Jueves · 08:00 – 10:00',
    motivo: 'Salud · Atención médica',
    descripcion: 'El 1 de octubre no pude asistir a Matemática II por una consulta médica y reposo indicado ese día. Adjunto el certificado médico como respaldo de mi inasistencia.',
    archivo: 'certificado_medico_01oct2026.pdf',
    archivoTamano: 'PDF · 248 KB · 1 página',
    estado: 'Pendiente',
    observacion: ''
  },
  {
    id: 'J-2026-005',
    estudiante: 'Coello Mendoza Joseph Alexander',
    carrera: 'Ingeniería en TI · Segundo semestre',
    fechaEnvio: 'Enviada el 5 de octubre de 2026 · 14:30',
    materia: 'Física I',
    codigoMateria: 'FIS-102',
    paralelo: 'Paralelo B',
    docente: 'Prof. Carolina Vélez',
    aula: 'Aula B-108',
    fechaFalta: '02 oct 2026',
    fechaFaltaLarga: '2 de octubre de 2026',
    horario: 'Viernes · 10:00 – 12:00',
    motivo: 'Calamidad doméstica',
    descripcion: 'Tuve una situación de emergencia familiar imprevista debidamente justificada por documento adjunto.',
    archivo: 'constancia_familiar_02oct.pdf',
    archivoTamano: 'PDF · 180 KB · 1 página',
    estado: 'Pendiente',
    observacion: ''
  },
  {
    id: 'J-2026-004',
    estudiante: 'Quintero Velásquez George Smith',
    carrera: 'Ingeniería en TI · Segundo semestre',
    fechaEnvio: 'Enviada el 5 de octubre de 2026 · 16:20',
    materia: 'Programación I',
    codigoMateria: 'INF-101',
    paralelo: 'Paralelo A',
    docente: 'Prof. Diego Cedeño',
    aula: 'Laboratorio 3',
    fechaFalta: '05 oct 2026',
    fechaFaltaLarga: '5 de octubre de 2026',
    horario: 'Lunes · 14:00 – 16:00',
    motivo: 'Trámite institucional',
    descripcion: 'Representación académica en evento institucional autorizado por la facultad.',
    archivo: 'oficio_comision_05oct.pdf',
    archivoTamano: 'PDF · 310 KB · 2 páginas',
    estado: 'Pendiente',
    observacion: ''
  },
  {
    id: 'J-2026-003',
    estudiante: 'Pilligua Saltos Michael Julean',
    carrera: 'Ingeniería en TI · Segundo semestre',
    fechaEnvio: 'Enviada el 3 de octubre de 2026 · 11:00',
    materia: 'Estadística Aplicada',
    codigoMateria: 'EST-203',
    paralelo: 'Paralelo C',
    docente: 'Prof. María Ponce',
    aula: 'Aula C-302',
    fechaFalta: '02 oct 2026',
    fechaFaltaLarga: '2 de octubre de 2026',
    horario: 'Viernes · 08:00 – 10:00',
    motivo: 'Salud · Atención odontológica',
    descripcion: 'Procedimiento dental de urgencia con reposo médico certificado.',
    archivo: 'certificado_dental.pdf',
    archivoTamano: 'PDF · 215 KB · 1 página',
    estado: 'Aceptada',
    observacion: 'Justificativo médico verificado y aprobado.'
  },
  {
    id: 'J-2026-002',
    estudiante: 'Torres Camacho Brayhan Jesus Daniel',
    carrera: 'Ingeniería en TI · Segundo semestre',
    fechaEnvio: 'Enviada el 2 de octubre de 2026 · 10:15',
    materia: 'Matemática II',
    codigoMateria: 'MAT-201',
    paralelo: 'Paralelo A',
    docente: 'Prof. Arturo Vera',
    aula: 'Aula B-204',
    fechaFalta: '01 oct 2026',
    fechaFaltaLarga: '1 de octubre de 2026',
    horario: 'Jueves · 08:00 – 10:00',
    motivo: 'Salud · Cuadro gripal',
    descripcion: 'Atención en dispensario médico universitario con prescripción médica.',
    archivo: 'dispensario_medico_01oct.pdf',
    archivoTamano: 'PDF · 190 KB · 1 página',
    estado: 'Aceptada',
    observacion: 'Validado por el centro médico universitario.'
  }
]

const HISTORIAL_ESTUDIANTE_INICIAL = {
  'MAT-201': {
    codigo: 'MAT-201',
    nombre: 'Matemática II',
    docente: 'Prof. Arturo Vera · Paralelo A',
    horario: 'Martes y jueves · 08:00 – 10:00 · Aula B-204',
    esHoy: true,
    etiquetaHorario: 'Clase hoy',
    porcentaje: 50,
    clases: 2,
    presentes: 1,
    atrasos: 0,
    faltas: 1,
    historialClases: [
      {
        fecha: '06 oct 2026',
        horario: 'Martes · 08:00 – 10:00',
        estado: 'Presente',
        observaciones: 'Asistencia registrada por el docente.',
        accionJustificar: false
      },
      {
        fecha: '01 oct 2026',
        horario: 'Jueves · 08:00 – 10:00',
        estado: 'Falta',
        observaciones: 'Sin justificativo presentado.',
        accionJustificar: true
      }
    ],
    tieneFaltaSinJustificar: true
  },
  'FIS-102': {
    codigo: 'FIS-102',
    nombre: 'Física I',
    docente: 'Prof. Carolina Vélez · Paralelo B',
    horario: 'Martes y viernes · 10:00 – 12:00 · Aula B-108',
    esHoy: true,
    etiquetaHorario: 'Clase hoy',
    porcentaje: 100,
    clases: 2,
    presentes: 1,
    atrasos: 1,
    faltas: 0,
    historialClases: [
      {
        fecha: '06 oct 2026',
        horario: 'Martes · 10:00 – 12:00',
        estado: 'Atraso',
        observaciones: 'Llegada con 10 min de retraso.',
        accionJustificar: false
      },
      {
        fecha: '02 oct 2026',
        horario: 'Viernes · 10:00 – 12:00',
        estado: 'Presente',
        observaciones: 'Asistencia registrada por la docente.',
        accionJustificar: false
      }
    ],
    tieneFaltaSinJustificar: false
  },
  'INF-101': {
    codigo: 'INF-101',
    nombre: 'Programación I',
    docente: 'Prof. Diego Cedeño · Paralelo A',
    horario: 'Lunes y miércoles · 14:00 – 16:00 · Laboratorio 3',
    esHoy: false,
    etiquetaHorario: 'Próxima clase: miércoles',
    porcentaje: 100,
    clases: 1,
    presentes: 1,
    atrasos: 0,
    faltas: 0,
    historialClases: [
      {
        fecha: '05 oct 2026',
        horario: 'Lunes · 14:00 – 16:00',
        estado: 'Presente',
        observaciones: 'Asistencia registrada por el docente.',
        accionJustificar: false
      }
    ],
    tieneFaltaSinJustificar: false
  },
  'EST-203': {
    codigo: 'EST-203',
    nombre: 'Estadística Aplicada',
    docente: 'Prof. María Ponce · Paralelo C',
    horario: 'Miércoles y viernes · 08:00 – 10:00 · Aula C-302',
    esHoy: false,
    etiquetaHorario: 'Próxima clase: miércoles',
    porcentaje: 100,
    clases: 1,
    presentes: 1,
    atrasos: 0,
    faltas: 0,
    historialClases: [
      {
        fecha: '02 oct 2026',
        horario: 'Viernes · 08:00 – 10:00',
        estado: 'Presente',
        observaciones: 'Asistencia registrada por la docente.',
        accionJustificar: false
      }
    ],
    tieneFaltaSinJustificar: false
  }
}

function leerJSON(clave, valorPorDefecto) {
  try {
    const raw = localStorage.getItem(clave)
    return raw ? JSON.parse(raw) : valorPorDefecto
  } catch {
    return valorPorDefecto
  }
}

function guardarJSON(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor))
}

function recalcularMetricasMateria(materia) {
  const clases = materia.historialClases.length
  let presentes = 0
  let atrasos = 0
  let faltas = 0
  let faltasSinJustificar = 0

  for (const c of materia.historialClases) {
    if (c.estado === 'Presente' || c.estado === 'Justificada') {
      presentes++
    } else if (c.estado === 'Atraso') {
      atrasos++
    } else if (c.estado === 'Falta') {
      faltas++
      if (c.accionJustificar) faltasSinJustificar++
    }
  }

  materia.clases = clases
  materia.presentes = presentes
  materia.atrasos = atrasos
  materia.faltas = faltas
  materia.porcentaje = clases > 0 ? Math.round(((presentes + atrasos) / clases) * 100) : 100
  materia.tieneFaltaSinJustificar = faltasSinJustificar > 0
}

export const storageService = {
  // Fecha del sistema (por defecto la fecha actual de Ecuador)
  obtenerFechaSistema() {
    const fechaEcuador = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Guayaquil' })
    return localStorage.getItem(CLAVES.FECHA_SISTEMA) || fechaEcuador
  },
  guardarFechaSistema(fechaISO) {
    if (fechaISO) localStorage.setItem(CLAVES.FECHA_SISTEMA, fechaISO)
  },
  formatearFechaLarga(fechaISO) {
    if (!fechaISO) return 'Lunes, 7 de diciembre de 2026'
    const [anio, mes, dia] = fechaISO.split('-').map(Number)
    const fecha = new Date(anio, mes - 1, dia)
    const texto = fecha.toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
    return texto.charAt(0).toUpperCase() + texto.slice(1)
  },

  // Sesión de usuario
  guardarSesion(usuario) {
    guardarJSON(CLAVES.SESION, usuario)
  },
  obtenerSesion() {
    return leerJSON(CLAVES.SESION, null)
  },
  cerrarSesion() {
    localStorage.removeItem(CLAVES.SESION)
  },

  // Asistencia de curso (Docente)
  obtenerListaEstudiantes(codigoMateria = 'MAT-201') {
    const clave = `${CLAVES.ASISTENCIA_MATERIA_PREFIJO}${codigoMateria}`
    const guardada = leerJSON(clave, null)
    if (guardada) return guardada
    const copia = ESTUDIANTES_INICIALES.map(e => ({ ...e }))
    guardarJSON(clave, copia)
    return copia
  },
  guardarListaEstudiantes(codigoMateria, lista) {
    const clave = `${CLAVES.ASISTENCIA_MATERIA_PREFIJO}${codigoMateria}`
    guardarJSON(clave, lista)
  },
  guardarUltimoRegistroAsistencia(resumen) {
    guardarJSON(CLAVES.ULTIMO_REGISTRO_ASISTENCIA, resumen)
  },
  obtenerUltimoRegistroAsistencia() {
    return leerJSON(CLAVES.ULTIMO_REGISTRO_ASISTENCIA, {
      codigoMateria: 'MAT-201',
      nombreMateria: 'Matemática II',
      presentes: 3,
      ausentes: 1,
      atrasados: 1,
      total: 5,
      fechaHora: '6 de octubre de 2026 · 08:12'
    })
  },

  // Sincronización Docente -> Estudiante: actualiza el historial de los estudiantes registrados
  registrarAsistenciaEnHistorial(codigoMateria, listaEstudiantes) {
    const mapaEstudiantes = [
      { id: 1, cedula: '0105847236', usuario: 'george.quintero' },
      { id: 2, cedula: '1716284950', usuario: 'carlos.basurto' }
    ]

    const mapaEstado = {
      presente: 'Presente',
      ausente: 'Falta',
      atraso: 'Atraso'
    }
    const [anio, mes, dia] = this.obtenerFechaSistema().split('-').map(Number)
    const mesesCortos = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
    const fechaHoy = `${String(dia).padStart(2, '0')} ${mesesCortos[mes - 1]} ${anio}`

    for (const refEst of mapaEstudiantes) {
      const registro = listaEstudiantes.find(e => e.id === refEst.id || e.cedula === refEst.cedula)
      if (!registro) continue

      const historial = this.obtenerHistorialEstudiante(refEst.usuario)
      const materia = historial[codigoMateria]
      if (!materia) continue

      const estadoLegible = mapaEstado[registro.estado] || 'Presente'
      const claseExistente = materia.historialClases.find(c => c.fecha === fechaHoy)
      const observacion =
        estadoLegible === 'Falta'
          ? 'Falta registrada por el docente.'
          : estadoLegible === 'Atraso'
          ? 'Atraso registrado por el docente.'
          : 'Asistencia registrada por el docente.'

      if (claseExistente) {
        claseExistente.estado = estadoLegible
        claseExistente.observaciones = observacion
        claseExistente.accionJustificar = estadoLegible === 'Falta'
      } else {
        materia.historialClases.unshift({
          fecha: fechaHoy,
          horario: 'Martes · Registro docente',
          estado: estadoLegible,
          observaciones: observacion,
          accionJustificar: estadoLegible === 'Falta'
        })
      }

      recalcularMetricasMateria(materia)
      guardarJSON(`${CLAVES.HISTORIAL_ESTUDIANTE}_${refEst.usuario}`, historial)
    }
  },

  // Materia seleccionada para historial del estudiante
  guardarMateriaHistorial(codigo) {
    localStorage.setItem(CLAVES.MATERIA_HISTORIAL, codigo)
  },
  obtenerMateriaHistorial() {
    return localStorage.getItem(CLAVES.MATERIA_HISTORIAL) || 'MAT-201'
  },

  // Historial del estudiante (independiente por usuario)
  obtenerHistorialEstudiante(usuarioParam) {
    const sesion = this.obtenerSesion()
    const usuario = usuarioParam || sesion?.usuario || 'carlos.basurto'
    const clave = `${CLAVES.HISTORIAL_ESTUDIANTE}_${usuario}`
    const guardado = leerJSON(clave, null)
    if (guardado) {
      let actualizado = false
      for (const key of Object.keys(HISTORIAL_ESTUDIANTE_INICIAL)) {
        if (!guardado[key]) {
          guardado[key] = JSON.parse(JSON.stringify(HISTORIAL_ESTUDIANTE_INICIAL[key]))
          actualizado = true
        }
      }
      if (actualizado) guardarJSON(clave, guardado)
      return guardado
    }
    const copia = JSON.parse(JSON.stringify(HISTORIAL_ESTUDIANTE_INICIAL))
    guardarJSON(clave, copia)
    return copia
  },

  // Solicitudes de justificación (solo estudiantes registrados)
  obtenerSolicitudes() {
    const apellidosRegistrados = ['quintero', 'basurto', 'coello', 'pilligua', 'torres']
    const esRegistrado = sol =>
      apellidosRegistrados.some(ap => sol.estudiante.toLowerCase().includes(ap))

    const guardadas = leerJSON(CLAVES.SOLICITUDES_JUSTIFICACION, null)
    if (guardadas) {
      const filtradas = guardadas.filter(esRegistrado)
      if (filtradas.length !== guardadas.length) {
        guardarJSON(CLAVES.SOLICITUDES_JUSTIFICACION, filtradas)
      }
      return filtradas
    }
    const copia = SOLICITUDES_INICIALES.map(s => ({ ...s }))
    guardarJSON(CLAVES.SOLICITUDES_JUSTIFICACION, copia)
    return copia
  },
  guardarSolicitudes(lista) {
    guardarJSON(CLAVES.SOLICITUDES_JUSTIFICACION, lista)
  },

  // Sincronización Estudiante -> Coordinación & Historial
  agregarSolicitud(nuevaSolicitud) {
    const actuales = this.obtenerSolicitudes()
    const numero = actuales.length + 1
    const id = `J-2026-${String(numero).padStart(3, '0')}`
    const registro = {
      id,
      estado: 'Pendiente',
      observacion: '',
      ...nuevaSolicitud
    }
    const actualizadas = [registro, ...actuales]
    this.guardarSolicitudes(actualizadas)

    // Actualizar observación en el historial del estudiante activo
    const sesion = this.obtenerSesion()
    const usuario = sesion?.usuario || 'carlos.basurto'
    const historial = this.obtenerHistorialEstudiante(usuario)
    const materia = historial[registro.codigoMateria]
    if (materia) {
      const claseFalta = materia.historialClases.find(c => c.estado === 'Falta')
      if (claseFalta) {
        claseFalta.observaciones = `Justificativo ${id} enviado (Pendiente de revisión).`
        claseFalta.accionJustificar = false
        recalcularMetricasMateria(materia)
        guardarJSON(`${CLAVES.HISTORIAL_ESTUDIANTE}_${usuario}`, historial)
      }
    }

    return registro
  },

  // Sincronización Coordinación -> Estudiante & Docente
  aplicarDecisionJustificacion(solicitud) {
    const nombreLower = solicitud.estudiante.toLowerCase()
    let usuario = null
    let idEstudiante = null
    if (nombreLower.includes('carlos basurto')) {
      usuario = 'carlos.basurto'
      idEstudiante = 2
    } else if (nombreLower.includes('quintero') || nombreLower.includes('george')) {
      usuario = 'george.quintero'
      idEstudiante = 1
    }
    if (!usuario) return

    const historial = this.obtenerHistorialEstudiante(usuario)
    const materia = historial[solicitud.codigoMateria]
    if (materia) {
      const claseObjetivo =
        materia.historialClases.find(c => c.estado === 'Falta') ||
        materia.historialClases.find(c => c.estado === 'Justificada')

      if (claseObjetivo) {
        if (solicitud.estado === 'Aceptada') {
          claseObjetivo.estado = 'Justificada'
          claseObjetivo.observaciones = `Justificación aprobada: ${solicitud.observacion}`
          claseObjetivo.accionJustificar = false
        } else if (solicitud.estado === 'Denegada') {
          claseObjetivo.estado = 'Falta'
          claseObjetivo.observaciones = `Justificación denegada: ${solicitud.observacion}`
          claseObjetivo.accionJustificar = true
        }
        recalcularMetricasMateria(materia)
        guardarJSON(`${CLAVES.HISTORIAL_ESTUDIANTE}_${usuario}`, historial)
      }
    }

    // Si Coordinación aprueba, también actualizar el estado en la lista del Docente
    if (solicitud.estado === 'Aceptada') {
      const lista = this.obtenerListaEstudiantes(solicitud.codigoMateria)
      const est = lista.find(e => e.id === idEstudiante)
      if (est && est.estado === 'ausente') {
        est.estado = 'presente'
        this.guardarListaEstudiantes(solicitud.codigoMateria, lista)
      }
    }
  }
}
