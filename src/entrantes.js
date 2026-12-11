// ROL: portero de los eventos que Identidad escucha (los emiten otras piezas).
// Qué hace: guarda el nombre de cada evento entrante y comprueba que su detail tiene la forma firmada en su contrato.
//   Devuelve los datos ya limpios, o null si el mensaje viene mal formado (la pieza lo ignora y no se rompe).
// Qué no hace: no escucha (ucjc-identidad.js), no pinta (vistas.js) ni emite nada.
// Qué toca: nada; son funciones puras.

export const EVT_CARRITO = 'ucjc:compra:carrito-cambiado@1';
export const EVT_CHECKOUT = 'ucjc:compra:checkout-iniciado@1';

const texto = (v) => typeof v === 'string' && v.trim() !== '';
const numero = (v, minimo) => typeof v === 'number' && Number.isFinite(v) && v >= minimo;

// carrito-cambiado@1: { lineas: [{ productoId, nombre, precio, cantidad }], totalLineas, momento }
export function carritoValido(detail) {
  if (!detail || !Array.isArray(detail.lineas) || !Number.isInteger(detail.totalLineas) || detail.totalLineas < 0) return null;
  const bien = detail.lineas.every((l) => l && texto(l.productoId) && texto(l.nombre) && numero(l.precio, 0) && Number.isInteger(l.cantidad) && l.cantidad >= 1);
  return bien ? { totalLineas: detail.totalLineas } : null;
}

// checkout-iniciado@1: { totalLineas (>= 1), totalImporte, moneda (EUR | USD | GBP), momento }
export function checkoutValido(detail) {
  if (!detail || !Number.isInteger(detail.totalLineas) || detail.totalLineas < 1) return null;
  if (!numero(detail.totalImporte, 0) || !/^[A-Z]{3}$/.test(detail.moneda ?? '')) return null;
  return { totalLineas: detail.totalLineas, totalImporte: detail.totalImporte, moneda: detail.moneda };
}
