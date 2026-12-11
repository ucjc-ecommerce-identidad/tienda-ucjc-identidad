// ROL: guardián de las preferencias de pantalla (idioma y densidad).
// Qué hace: define los valores permitidos, valida lo que llega y lo guarda/recupera de localStorage.
// Qué no hace: no emite eventos (eventos.js), no pinta (vistas.js) ni toca el DOM (ucjc-identidad.js).
// Qué toca: localStorage, siempre dentro de try/catch (puede estar bloqueado o vacío); sin él, se usan los valores por defecto.

const CLAVE = 'ucjc-identidad:preferencias';

export const IDIOMAS = { es: 'Español', en: 'English' };
export const DENSIDADES = { comoda: 'Cómoda', compacta: 'Compacta' };
export const POR_DEFECTO = Object.freeze({ idioma: 'es', densidad: 'comoda' });

// Devuelve siempre unas preferencias válidas: lo que no esté permitido se sustituye por el valor por defecto.
export function normalizar(p) {
  const idioma = Object.hasOwn(IDIOMAS, p?.idioma) ? p.idioma : POR_DEFECTO.idioma;
  const densidad = Object.hasOwn(DENSIDADES, p?.densidad) ? p.densidad : POR_DEFECTO.densidad;
  return { idioma, densidad };
}

export function leerPreferencias() {
  try {
    return normalizar(JSON.parse(localStorage.getItem(CLAVE)));
  } catch {
    return { ...POR_DEFECTO };
  }
}

export function guardarPreferencias(p) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(normalizar(p)));
  } catch {
    // Sin almacenamiento la preferencia vale solo mientras la pieza está abierta.
  }
}
