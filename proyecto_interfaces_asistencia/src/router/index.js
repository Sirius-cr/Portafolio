import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DocentePanelView from '../views/DocentePanelView.vue'
import DocenteTomaListaView from '../views/DocenteTomaListaView.vue'
import DocenteAsistenciaGuardadaView from '../views/DocenteAsistenciaGuardadaView.vue'
import EstudiantePanelView from '../views/EstudiantePanelView.vue'
import EstudianteHistorialView from '../views/EstudianteHistorialView.vue'
import EstudianteSolicitarJustificativoView from '../views/EstudianteSolicitarJustificativoView.vue'
import CoordinacionJustificacionesView from '../views/CoordinacionJustificacionesView.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/docente-panel', name: 'docente-panel', component: DocentePanelView },
  { path: '/docente-toma-lista', name: 'docente-toma-lista', component: DocenteTomaListaView },
  { path: '/docente-asistencia-guardada', name: 'docente-asistencia-guardada', component: DocenteAsistenciaGuardadaView },
  { path: '/estudiante-panel', name: 'estudiante-panel', component: EstudiantePanelView },
  { path: '/estudiante-historial', name: 'estudiante-historial', component: EstudianteHistorialView },
  { path: '/estudiante-solicitar-justificativo', name: 'estudiante-solicitar-justificativo', component: EstudianteSolicitarJustificativoView },
  { path: '/coordinacion-justificaciones', name: 'coordinacion-justificaciones', component: CoordinacionJustificacionesView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
