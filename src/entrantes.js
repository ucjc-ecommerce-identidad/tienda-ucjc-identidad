// ROL: portero de los eventos que Identidad escucha (los emiten otras piezas).
// Qué hace: guarda el nombre de cada evento entrante y comprueba que su detail tiene la forma firmada en su contrato.
//   Devuelve los datos ya limpios, o null si el mensaje viene mal formado (la pieza lo ignora y no se rompe).
// Qué no hace: no escucha (ucjc-identidad.js), no pinta (vistas.js) ni emite nada.
// Qué toca: nada; son funciones puras.

export const EVT_CARRITO = 'ucjc:compra:carrito-cambiado@1';
export const EVT_CHECKOUT = 'ucjc:compra:checkout-iniciado@1';
export const EVT_PEDIDOS = 'ucjc:datos:lista-pedidos-cambiada@1';
export const EVT_SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1';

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

// lista-pedidos-cambiada@1: { usuarioId (texto | null), totalPedidos (>= 0), ultimoPedidoId (texto | null), momento }
export function pedidosValido(detail) {
  if (!detail || !(detail.usuarioId === null || texto(detail.usuarioId))) return null;
  if (!Number.isInteger(detail.totalPedidos) || detail.totalPedidos < 0) return null;
  if (!(detail.ultimoPedidoId === null || texto(detail.ultimoPedidoId))) return null;
  return { usuarioId: detail.usuarioId, totalPedidos: detail.totalPedidos };
}

// seleccion-cambiada@1: { productoId, nombre, precio, momento }. Con ficha cerrada los tres son null.
// Devuelve { productoId: null } (ficha cerrada), { productoId, nombre } (ficha abierta) o null si viene mal formado.
export function seleccionValida(detail) {
  if (!detail) return null;
  if (detail.productoId === null) return detail.nombre === null && detail.precio === null ? { productoId: null } : null;
  if (!texto(detail.productoId) || !texto(detail.nombre) || !numero(detail.precio, 0)) return null;
  return { productoId: detail.productoId, nombre: detail.nombre };
}
