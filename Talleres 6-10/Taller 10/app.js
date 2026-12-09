const STORAGE_KEY = 'directorio_perfiles_v1';

const PERFILES_INICIALES = [
  {
    nombre: 'Carlos Mendoza',
    rol: 'Desarrollador Web',
    edad: 22,
    hobbies: 'Gaming, Guitarra, Basket'
  },
  {
    nombre: 'Ana Morales',
    rol: 'Diseñadora UX/UI',
    edad: 24,
    hobbies: 'Ilustración, Cine, Viajes'
  }
];

function obtenerPerfiles() {
  const guardados = localStorage.getItem(STORAGE_KEY);
  if (guardados) {
    return JSON.parse(guardados);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(PERFILES_INICIALES));
  return PERFILES_INICIALES;
}

function guardarPerfiles(perfiles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(perfiles));
}

function renderizarTarjetas() {
  const contenedor = document.getElementById('cardsContainer');
  const perfiles = obtenerPerfiles();
  contenedor.innerHTML = '';

  perfiles.forEach((perfil) => {
    const card = document.createElement('article');
    card.className = 'profile-card';
    card.innerHTML = `
      <h3>${perfil.nombre}</h3>
      <div class="role">${perfil.rol}</div>
      <p><strong>Edad:</strong> ${perfil.edad} años</p>
      <p><strong>Hobbies:</strong> ${perfil.hobbies}</p>
    `;
    contenedor.appendChild(card);
  });
}

document.getElementById('profileForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const rol = document.getElementById('rol').value.trim();
  const edad = Number(document.getElementById('edad').value);
  const hobbies = document.getElementById('hobbies').value.trim();

  if (!nombre || !rol || !edad || !hobbies) return;

  const perfiles = obtenerPerfiles();
  perfiles.push({ nombre, rol, edad, hobbies });
  guardarPerfiles(perfiles);

  this.reset();
  renderizarTarjetas();
});

renderizarTarjetas();
