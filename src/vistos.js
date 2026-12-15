// ROL: historial de «últimos vistos» de cada cuenta.
// Qué hace: guarda, por id de usuario, los últimos productos abiertos en una ficha (seleccion-cambiada@1), del más
//   reciente al más antiguo, sin repetir y como mucho MAX. Así sobreviven a cerrar sesión y a recargar la página (F5):
//   al volver a entrar la misma persona, vuelven; otra persona no los ve.
// Qué no hace: no escucha eventos (ucjc-identidad.js), no valida el detail (entrantes.js) y no pinta (vistas.js).
// Qué toca: localStorage, siempre dentro de try/catch (puede estar bloqueado); sin él, el historial vale solo en memoria.

const PREFIJO = 'ucjc-identidad:vistos:';
export const MAX = 4;

const memoria = new Map(); // respaldo si localStorage no está disponible

const limpio = (lista) =>
  Array.isArray(lista)
    ? lista.filter((v) => v && typeof v.productoId === 'string' && typeof v.nombre === 'string').slice(0, MAX)
    : [];

export function leerVistos(usuarioId) {
  if (!usuarioId) return [];
  let crudo;
  try {
    crudo = localStorage.getItem(PREFIJO + usuarioId);
  } catch {
    return limpio(memoria.get(usuarioId)); // sin almacenamiento: lo que haya en memoria
  }
  try {
    return limpio(JSON.parse(crudo));
  } catch {
    return []; // dato corrupto: se empieza de cero
  }
}

// Pone `visto` el primero (si ya estaba, lo sube) y devuelve la lista nueva.
export function anotarVisto(usuarioId, visto) {
  if (!usuarioId || !visto) return [];
  const lista = [{ productoId: visto.productoId, nombre: visto.nombre }, ...leerVistos(usuarioId).filter((v) => v.productoId !== visto.productoId)].slice(0, MAX);
  try {
    localStorage.setItem(PREFIJO + usuarioId, JSON.stringify(lista));
  } catch {
    memoria.set(usuarioId, lista); // sin almacenamiento el historial vale solo mientras la página está abierta
  }
  return lista;
}

// Solo para los tests.
export const _vaciarMemoria = () => memoria.clear();
