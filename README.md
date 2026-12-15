# tienda-ucjc-identidad

Pieza de Identidad de la Tienda UCJC (proyecto de micro-frontends). Se encarga del login simulado, la sesión y el perfil del usuario.

Custom element: `<ucjc-identidad>`

**Versión actual: `0.3.3`** (publicada en Pages como `v0.3.3`). La 0.3.3 corrige los tres fallos de Identidad A señalados en la evaluación entre pares del 15/12 (sin cambiar ningún evento):

1. **Idioma**: al elegir English, toda la interfaz de la pieza (login, registro, recuperación, perfil, errores y avisos) se traduce al momento; la preferencia se guarda en el navegador y manda también en el login tras cerrar sesión o recargar.
2. **Últimos vistos**: lo abierto en una ficha (`seleccion-cambiada@1`) se guarda por cuenta (hasta 4, sin repetir). Al cerrar sesión desaparece de la pantalla; al volver a entrar la misma persona, o tras F5, vuelve. Otra persona no lo ve.
3. **Sin sesión al pagar** (`checkout-iniciado@1`): la pieza abre el inicio de sesión, se trae a la vista y deja el cursor en el email.

Las versiones anteriores siguen publicadas y no se han modificado: la 0.3.2 añadió la escucha de `carrito-cambiado@2` y `lista-pedidos-cambiada@2`, la 0.3.1 cambió el aspecto del bloque «Preferencias» y la 0.3.0 incorporó los cinco contratos del 09/12.

## Qué hace esta versión

- Emite `sesion-cambiada@1` y, nuevo en la 0.3.0, `preferencias-cambiadas@1`.
- Escucha seis eventos de las otras piezas y reacciona de forma visible: `carrito-cambiado@1` y `@2`, `checkout-iniciado@1`, `lista-pedidos-cambiada@1` y `@2`, y `seleccion-cambiada@1`.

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

`ucjc:identidad:preferencias-cambiadas@1`: cómo quiere ver la tienda el usuario. Se lanza al cargar la pieza, con las preferencias guardadas (por defecto `es` y `comoda`), y cada vez que se cambia el idioma o la densidad en el bloque «Preferencias» del perfil. Lo usan Descubrimiento, Compra y Datos.

```json
{ "idioma": "es", "densidad": "comoda", "momento": "2026-12-09T16:20:00+01:00" }
```

Idiomas disponibles: `es` y `en`. Densidad: `comoda` o `compacta`. Se guardan en el navegador (`localStorage`); si no está disponible, se usan los valores por defecto.

### Eventos que escuchamos

| Evento | Lo manda | Qué se ve en Identidad |
|---|---|---|
| `ucjc:compra:carrito-cambiado@1` | Compra | Sin sesión: aviso en el login («Tienes 2 unidades en el carrito: inicia sesión para comprar»). Con sesión: fila «Carrito» en el perfil. |
| `ucjc:compra:checkout-iniciado@1` | Compra | Sin sesión: abre el inicio de sesión con un aviso y lo anuncia. Con sesión: fila «Pago en curso» con unidades e importe. |
| `ucjc:datos:lista-pedidos-cambiada@1` | Datos | Fila «Pedidos» en el perfil, solo si la lista es del usuario que tiene la sesión. Con 0 pedidos no se muestra. |
| `ucjc:descubrimiento:seleccion-cambiada@1` | Descubrimiento | Fila «Último visto» con el nombre del producto. Al cerrar la ficha (todo a `null`) se conserva el último. |
| `ucjc:compra:carrito-cambiado@2` | Compra | Misma reacción que el `@1`. Añade `moneda` (`EUR`, `USD` o `GBP`), obligatoria: sin ella el mensaje se ignora. |
| `ucjc:datos:lista-pedidos-cambiada@2` | Datos | Misma reacción que el `@1`. Añade `causa` (`carga`, `login`, `pedido` o `logout`) y `revision` (entero ≥ 1), obligatorias. |

Reglas comunes de lo que escuchamos:

- Si el `detail` no tiene la forma firmada en el contrato, se ignora sin romper nada (`src/entrantes.js`).
- El carrito vacío borra el pago en curso (el pedido ya se ha confirmado). Al cerrar sesión se olvidan el pago, los pedidos y el último visto, porque eran de la persona que sale.
- El nombre del producto lo manda otra pieza, así que se escapa antes de pintarlo.
- Las reacciones no repintan la tarjeta: no se pierde lo que se esté escribiendo ni el foco.
- Los `@1` siguen funcionando. Si una pieza emite el `@1` y el `@2`, ambos producen el mismo resultado visible, sin duplicados.
- `lista-pedidos-cambiada@2`: una `revision` menor o igual que la última vista se ignora, por ser un eco antiguo (regla 5 del contrato). Cada `usuarioId` lleva su propia serie, y el logout (`usuarioId: null`) otra aparte. El `@1` no lleva `revision` y se aplica siempre.

### Lo que no hace esta versión

- No traduce su propia interfaz según el idioma elegido: el selector solo emite el evento para que lo usen las demás piezas.
- «Pedidos» y «Último visto» aparecen como filas del perfil, no pegados al nombre.
- Los eventos de Compra, Datos y Descubrimiento se han probado con payloads simulados y con los tests; la prueba con las piezas reales depende de que cada equipo publique los suyos.
- El carrito del `@2` no muestra importes: Identidad solo usa el total de unidades, aunque `moneda` se valida.


### Probar los `@2` a mano

Con `npm run dev` abierto, en la consola del navegador (en Firefox hay que escribir antes `permitir pegar`) y con la sesión iniciada con la cuenta demo (id `u-demo`). Cada evento sale en la consola como `[evento ucjc]`, también los que la pieza ignora.

```js
window.dispatchEvent(new CustomEvent('ucjc:compra:carrito-cambiado@2', { detail: {
  lineas: [{ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 21.99, cantidad: 2 }],
  totalLineas: 2, moneda: 'USD', momento: new Date().toISOString() } })); // «Carrito: 2 unidades»; sin `moneda` se ignora
const lista = (revision, total) => window.dispatchEvent(new CustomEvent('ucjc:datos:lista-pedidos-cambiada@2', { detail: {
  usuarioId: 'u-demo', totalPedidos: total, ultimoPedidoId: 'PED-2026-1214', momento: new Date().toISOString(), causa: 'pedido', revision } }));
lista(5, 3); // «Pedidos: 3 pedidos»
lista(4, 9); // revisión anterior: se ignora, sigue en 3
lista(6, 4); // «Pedidos: 4 pedidos»
```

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

Comprueban el custom element, el `export default`, el evento `@1`, login correcto e incorrecto, registro y email repetido. Hay un test por cada evento nuevo: `src/preferencias.test.js` (lo que emitimos: `detail`, guardado y casos raros), `src/entrantes.test.js`, `src/entrantes2.test.js` y `src/entrantes3.test.js` (lo que se escucha: reacción visible con el payload de la ficha, mensajes mal formados, revisiones antiguas de la lista `@2` y dejar de escuchar al desmontar).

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