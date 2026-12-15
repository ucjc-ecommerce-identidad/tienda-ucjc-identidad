# Evidencia 16/12 · Grupo Identidad (Identidad A + Compra B)

Responsable: Sebastián Blanco. Esbozo de la secuencia de [`SECUENCIA-INTEGRACION-16.md`](https://github.com/cesar-andress/tienda-ucjc-contratos/blob/main/eventos/SECUENCIA-INTEGRACION-16.md).

## 1. Tags y URL del `remote.js`

| Variante | Tag | URL |
| --- | --- | --- |
| Identidad A | `v0.3.3` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-identidad/v0.3.3/remote.js |
| Compra B | `v0.5.1` | https://ucjc-ecommerce-identidad.github.io/tienda-ucjc-compra-b/v0.5.1/remote.js |

## 2. Query usada

```text
?identidad=a&descubrimiento=a&compra=b&datos=b
```

## 3. Guion de los 8 pasos (automatizado)

La secuencia está escrita como prueba: [`integracion/secuencia-16-12.e2e.js`](../integracion/secuencia-16-12.e2e.js) (`npx playwright test integracion/secuencia-16-12.e2e.js`). Abre la tienda real, recorre los pasos en orden, comprueba cada uno y deja una captura por paso y el registro de eventos ([`evidencia-16-12/eventos.json`](evidencia-16-12/eventos.json)).

| Paso | Qué se hace | Qué se comprueba | Captura |
| --- | --- | --- | --- |
| 1 | Login demo | `sesion-cambiada@1` con `autenticado: true` y usuario `u-demo` | [paso-1](evidencia-16-12/paso-1.png) |
| 2 | EUR · añadir camiseta | `carrito-cambiado@2`: 1 línea, cantidad 1, EUR | [paso-2](evidencia-16-12/paso-2.png) |
| 3 | USD · la misma camiseta | 1 línea, cantidad 2, en USD (Opción A) | [paso-3](evidencia-16-12/paso-3.png) |
| 3b | EUR · la misma camiseta | 1 línea, cantidad 3, en EUR (escenario camiseta) | [paso-3b](evidencia-16-12/paso-3b.png) |
| 4 | Ir a pagar · confirmar | `checkout-iniciado@1`, `pedido-confirmado@2` con una sola `moneda`, carrito vacío | [paso-4](evidencia-16-12/paso-4.png) |
| 5 | Mis pedidos | `lista-pedidos-cambiada@2` con `causa: "pedido"`; Identidad muestra «Pedidos: 1» | [paso-5](evidencia-16-12/paso-5.png) |
| 6 | Logout | `sesion-cambiada@1` sin usuario; lista `@2` con `usuarioId: null`, `causa: "logout"` | [paso-6](evidencia-16-12/paso-6.png) |
| 7 | Login otra vez | lista `@2` con `causa: "login"` y `revision` mayor; vuelve el pedido | [paso-7](evidencia-16-12/paso-7.png) |
| 8 | Extra | `seleccion-cambiada@1` → «Último visto» en Identidad; idioma English → Identidad se traduce y emite `preferencias-cambiadas@1`, y las demás piezas reaccionan | [paso-8](evidencia-16-12/paso-8.png) |

Moneda y «añadir» se lanzan con sus eventos firmados (`moneda-cambiada@1`, `anadir-al-carrito@2` y `@1` en el mismo clic, como hace Descubrimiento A en vivo), para no depender del diseño de otro equipo. Comprobado aparte con el botón real «Añadir» de Descubrimiento A: Compra B suma 1 unidad, no 2.

## 4. Evidencia Opción A y `lista@2`

- Opción A: pasos 3 y 3b (1 línea; cantidad 2 y después 3; el carrito se reexpresa en la moneda nueva).
- `lista-pedidos-cambiada@2`: secuencia `carga` → `pedido` → `logout` → `login` en `eventos.json`, con `revision` creciente por serie; Identidad descarta las revisiones viejas (regla 5 del contrato).

## 5. Usabilidad: fallos de la evaluación entre pares (15/12) corregidos en la v0.3.3

| Fallo señalado en Identidad A | Arreglo |
| --- | --- |
| Al cambiar de idioma solo se dispara el evento; la interfaz no se traduce ni se guarda | Toda la pieza se traduce al momento; la preferencia se guarda y manda también en el login tras cerrar sesión o F5 |
| «Últimos vistos» no sobrevive a cerrar sesión ni a F5 | Historial por cuenta en el navegador (hasta 4, sin repetir); vuelve al entrar la misma persona; otra no lo ve |
| Sin sesión no se abre el login | Al pulsar «Ir a pagar» sin sesión, Identidad abre el login, se trae a la vista y pone el cursor en el email |

Pruebas: 170 unitarias (Vitest) y 11 de integración contra la tienda real (todas las combinaciones del manifest).

## 6. Deuda honesta

- **La sesión no sobrevive a F5.** Identidad no guarda la sesión en el navegador (así desde la v0.2.2): tras recargar, la persona vuelve a entrar. Lo que sí se conserva es su historial de vistos y la preferencia de idioma.
- **Las cuentas creadas en «Crear cuenta» viven en memoria**: se pierden al recargar. Solo las cuentas demo son fijas.
- **Traducción solo español e inglés**, y solo de la interfaz propia de Identidad (los nombres de producto los traduce, o no, Descubrimiento).
