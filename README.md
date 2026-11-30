# tienda-ucjc-identidad

Pieza de Identidad de la Tienda UCJC (proyecto de micro-frontends). Se encarga del login simulado, la sesión y el perfil del usuario.

Custom element: `<ucjc-identidad>`

## Equipo

| Nombre | Correo | GitHub |
|---|---|---|
| Sebastián Blanco (responsable) | sebastianmarcelo.blanco@alumno.ucjc.edu | [@sebasxblanco](https://github.com/sebasxblanco) |
| Olivia Troitiño Frydrych | olivia.troitinofrydrych@alumno.ucjc.edu | [@oliviatroitino](https://github.com/oliviatroitino) |
| Ingrid Carvalhais Silva | ingrid.carvalhaissilva@alumno.ucjc.edu | |
| Fernando Melero Muñoz | fmeleromunoz@gmail.com | [@FerMelero](https://github.com/FerMelero) |
| Giordano Fabio Castilla García | giordano.fcg@gmail.com | [@Giordano-jpg](https://github.com/Giordano-jpg) |

## Cómo arrancarlo

```bash
npm install
npm run dev
```

## Eventos

Los eventos se lanzan en `window` como `CustomEvent`. El nombre lleva la versión (`@1`); el `detail` no.

### Eventos que emitimos

`ucjc:identidad:sesion-cambiada@1`: se lanza al iniciar o cerrar sesión, y una vez al cargar la pieza con el estado actual. Lo usan Compra (para confirmar el pedido) y Datos (para cargar los pedidos del usuario).

```json
{
  "autenticado": true,
  "usuario": { "id": "u-123", "email": "ana@alumno.ucjc.edu", "nombre": "Ana Pérez" },
  "momento": "2026-10-26T10:00:00Z"
}
```

Si se cierra sesión, va con `autenticado: false` y `usuario: null`. Permisos y roles se quedan dentro de la pieza y no salen al bus.

### Pendiente (otro PR)

`sesion-solicitada` y `sesion-consultada` quedan fuera de `@1`.

## Cómo se publica (contrato de carga del shell)

Requisito: **Node ≥ 20** (el workflow usa Node 22).

1. `npm ci && npm run build` → genera `dist/remote.js`.
2. Etiquetar y empujar: `git tag v0.2.0 && git push origin v0.2.0`.
3. El workflow `.github/workflows/release.yml` publica `dist/` en la rama `gh-pages` bajo `v0.2.0/`.
4. En el repo: *Settings → Pages* → Source: rama **`gh-pages`**, carpeta **`/`**.
5. URL esperada: `https://<usuario-o-org>.github.io/<repo>/v0.2.0/remote.js`.

Cada release publica también su **página propia** (`demo/index.html` → `dist/index.html`), que carga el mismo `remote.js` y muestra los eventos emitidos:

- Última release: https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/ (redirige a la carpeta del último tag)
- Una release concreta: `https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/vX.Y.Z/`
- Para el shell: `https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/vX.Y.Z/remote.js`

Un tag no se mueve nunca: si hay que corregir algo, se publica una versión nueva.

Esta pieza exporta `{ nombre, version }` y registra su custom element al importar el módulo.

### Tests

```bash
npm test
```

Comprueban el custom element, el `export default`, el evento `@1`, login correcto e incorrecto, registro y email repetido.

`src/contratos.test.js` revisa, sin red, las reglas comunes: solo eventos firmados, sin oyentes olvidados, sin `!important`, colores solo como reserva de `var(--ucjc-*)` (salvo los logos de los proveedores) y versión del campus.

### Antes de hacer commit

La primera vez, después de `npm ci`, hay que descargar el navegador de pruebas:

```bash
npx playwright install --only-shell chromium
```

Y antes de cada commit:

```bash
npm run verificar
```

Ejecuta los tests anteriores, el build y los tests de integración (`npm run test:integracion`, alrededor de 1 minuto y con Internet). Estos abren la tienda real con nuestro `dist/remote.js` en lugar de Identidad A y lo prueban con todas las combinaciones de Descubrimiento, Compra y Datos del manifest. No publican nada.

Si falla una sola variante, puede que haya cambiado la pieza de otro equipo: comprobad si también falla en la tienda sin nuestros cambios.
