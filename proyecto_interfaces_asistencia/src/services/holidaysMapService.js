const API_KEY = import.meta.env.VITE_HOLIDAYSMAP_API_KEY;
const ENDPOINT = 'https://holidaysmap.com/api/v1/holidays';
const CACHE_PREFIX = 'hm_ec_manta_';

function formatearFechaDMY(fechaISO) {
  // Convierte 'YYYY-MM-DD' (ejemplo: '2026-11-02') a 'DD-MM-YYYY' ('02-11-2026')
  const [anio, mes, dia] = fechaISO.split('-');
  return `${dia}-${mes}-${anio}`;
}

export async function verificarFeriadoManta(fechaISO) {
  if (!fechaISO) return null;

  // 1. Validar feriados fijos y locales de Ecuador / Manta
  const [anio, mes, dia] = fechaISO.split('-');
  const mesDia = `${mes}-${dia}`;

  const FERIADOS_ECUADOR = {
    '01-01': { nombre: 'Año Nuevo', tipo: 'Nacional (Ecuador)' },
    '05-01': { nombre: 'Día del Trabajo', tipo: 'Nacional (Ecuador)' },
    '05-10': { nombre: 'Día de la Madre', tipo: 'Nacional (Ecuador)' },
    '05-24': { nombre: 'Batalla de Pichincha', tipo: 'Nacional (Ecuador)' },
    '08-10': { nombre: 'Primer Grito de Independencia', tipo: 'Nacional (Ecuador)' },
    '10-09': { nombre: 'Independencia de Guayaquil', tipo: 'Nacional (Ecuador)' },
    '11-02': { nombre: 'Día de los Difuntos', tipo: 'Nacional (Ecuador)' },
    '11-03': { nombre: 'Independencia de Cuenca', tipo: 'Nacional (Ecuador)' },
    '11-04': { nombre: 'Cantonización de Manta', tipo: 'Cantonal (Manta)' },
    '12-25': { nombre: 'Navidad', tipo: 'Nacional (Ecuador)' }
  };

  // Feriados móviles 2026 en Ecuador
  const FERIADOS_MOVILES_2026 = {
    '2026-02-16': { nombre: 'Carnaval', tipo: 'Nacional (Ecuador)' },
    '2026-02-17': { nombre: 'Carnaval', tipo: 'Nacional (Ecuador)' },
    '2026-04-03': { nombre: 'Viernes Santo', tipo: 'Nacional (Ecuador)' }
  };

  const feriadoLocal = FERIADOS_MOVILES_2026[fechaISO] || FERIADOS_ECUADOR[mesDia];
  if (feriadoLocal) {
    return {
      fecha: fechaISO,
      nombre: feriadoLocal.nombre,
      tipo: feriadoLocal.tipo
    };
  }

  // 2. Revisar caché local para no gastar las 100 peticiones mensuales de la API
  const cacheKey = `${CACHE_PREFIX}${fechaISO}`;
  const enCache = localStorage.getItem(cacheKey);
  if (enCache !== null) {
    return JSON.parse(enCache);
  }

  // 3. Consultar feriados nacionales de Ecuador (code=EC) en HolidaysMap
  if (!API_KEY) {
    localStorage.setItem(cacheKey, JSON.stringify(null));
    return null;
  }

  try {
    const fechaDMY = formatearFechaDMY(fechaISO);
    const url = `${ENDPOINT}?key=${API_KEY}&code=EC&date=${fechaDMY}`;

    const response = await fetch(url);
    if (!response.ok) return null;

    const data = await response.json();
    const lista = data.holidays || (Array.isArray(data) ? data : []);

    if (lista.length > 0) {
      const feriadoNacional = {
        fecha: fechaISO,
        nombre: lista[0].name || 'Feriado Nacional',
        tipo: 'Nacional (Ecuador)'
      };
      localStorage.setItem(cacheKey, JSON.stringify(feriadoNacional));
      return feriadoNacional;
    }
  } catch (error) {
    console.error('Error conectando con HolidaysMap:', error);
  }

  localStorage.setItem(cacheKey, JSON.stringify(null));
  return null;
}