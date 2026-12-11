// ROL: gestor de eventos hacia fuera (el contrato con el resto de la tienda).
// Qué hace: emite en window los eventos firmados de Identidad: `ucjc:identidad:sesion-cambiada@1` y
//   `ucjc:identidad:preferencias-cambiadas@1`, cada uno con el detail firmado en su contrato.
// Qué no hace: no decide cuándo emitir (lo decide el componente), no lee el DOM y no añade campos.
// Qué toca: window (dispatchEvent). El detail de la sesión lleva SOLO autenticado, usuario ({id, email, nombre} o null) y momento;
//   el de las preferencias, SOLO idioma, densidad y momento.

export const EVT = 'ucjc:identidad:sesion-cambiada@1';

export function emitirSesion(usuario) {
  const detail = {
    autenticado: Boolean(usuario),
    usuario: usuario ? { id: usuario.id, email: usuario.email, nombre: usuario.nombre } : null,
    momento: new Date().toISOString(),
  };
  window.dispatchEvent(new CustomEvent(EVT, { detail }));
}

export const EVT_PREFERENCIAS = 'ucjc:identidad:preferencias-cambiadas@1';

export function emitirPreferencias({ idioma, densidad }) {
  const detail = { idioma, densidad, momento: new Date().toISOString() };
  window.dispatchEvent(new CustomEvent(EVT_PREFERENCIAS, { detail }));
}
