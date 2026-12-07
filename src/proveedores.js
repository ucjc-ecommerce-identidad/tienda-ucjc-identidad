// ROL: proveedores de inicio de sesión (lista de datos).
// Qué hace: guarda, para cada proveedor simulado, su id, su nombre visible y su logo SVG en línea.
// Qué no hace: no contacta con ningún proveedor (no hay OAuth, ni scripts, ni peticiones externas), no toca el DOM
//   y no decide el flujo. Los logos son decorativos (aria-hidden): el nombre accesible del botón es el texto.
// Qué toca: nada; solo exporta datos. El orden de la lista es el orden en pantalla.
// Contrato presentacion-campus@1: ningún color escrito a mano; los logos pintan con currentColor (el color de texto del botón).

const logo = (cuerpo) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${cuerpo}</svg>`;

export const PROVEEDORES = [
  {
    id: 'google',
    nombre: 'Google',
    logo: logo(
      '<path fill="currentColor" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81z"/>' +
        '<path fill="currentColor" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.28v3.09A12 12 0 0 0 12 24z"/>' +
        '<path fill="currentColor" d="M5.29 14.3a7.2 7.2 0 0 1 0-4.6V6.61H1.28a12 12 0 0 0 0 10.78l4.01-3.09z"/>' +
        '<path fill="currentColor" d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.09C6.23 6.86 8.88 4.75 12 4.75z"/>'
    ),
  },
  {
    id: 'microsoft',
    nombre: 'Microsoft',
    logo: logo(
      '<path fill="currentColor" d="M2 2h9.5v9.5H2z"/><path fill="currentColor" d="M12.5 2H22v9.5h-9.5z"/>' +
        '<path fill="currentColor" d="M2 12.5h9.5V22H2z"/><path fill="currentColor" d="M12.5 12.5H22V22h-9.5z"/>'
    ),
  },
  {
    id: 'github',
    nombre: 'GitHub',
    logo: logo(
      '<path fill="currentColor" d="M12 .3a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3z"/>'
    ),
  },
];

export const proveedor = (id) => PROVEEDORES.find((p) => p.id === id) ?? null;
