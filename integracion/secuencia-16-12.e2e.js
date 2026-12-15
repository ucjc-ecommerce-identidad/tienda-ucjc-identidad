// ROL: evidencia de la secuencia obligatoria del 16/12 (SECUENCIA-INTEGRACION-16.md de tienda-ucjc-contratos).
// Qué hace: abre la tienda real del profesor con nuestras dos variantes (Identidad A con el dist/ local y Compra B
//   publicada), recorre los 8 pasos en orden y comprueba lo que pide la tabla del profesor. Deja capturas y el registro
//   de eventos en docs/evidencia-16-12/ para el portfolio.
// Query fija: ?identidad=a&descubrimiento=a&compra=b&datos=b
// Qué no hace: no publica nada. Moneda y «añadir» se lanzan con sus eventos firmados (moneda-cambiada@1 y
//   anadir-al-carrito@1/@2), igual que haría Descubrimiento, para no depender del diseño de otro equipo.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

const TIENDA = 'https://cesar-andress.github.io/tienda-ucjc-shell/';
const QUERY = { identidad: 'a', descubrimiento: 'a', compra: 'b', datos: 'b' };
const SALIDA = new URL('../docs/evidencia-16-12/', import.meta.url);
const remoto = readFileSync(new URL('../dist/remote.js', import.meta.url), 'utf8');
const { ab } = await (await fetch(`${TIENDA}manifest.json`, { cache: 'no-store' })).json();
const urlIdentidad = ab.identidad.variantes.a.url;

const E = {
  sesion: 'ucjc:identidad:sesion-cambiada@1',
  pref: 'ucjc:identidad:preferencias-cambiadas@1',
  moneda: 'ucjc:descubrimiento:moneda-cambiada@1',
  anadir1: 'ucjc:descubrimiento:anadir-al-carrito@1',
  anadir2: 'ucjc:descubrimiento:anadir-al-carrito@2',
  carrito2: 'ucjc:compra:carrito-cambiado@2',
  pedido2: 'ucjc:compra:pedido-confirmado@2',
  lista1: 'ucjc:datos:lista-pedidos-cambiada@1',
  lista2: 'ucjc:datos:lista-pedidos-cambiada@2',
  seleccion: 'ucjc:descubrimiento:seleccion-cambiada@1',
};

test('secuencia del 16/12 con Identidad A + Compra B', async ({ page }) => {
  test.setTimeout(120_000);
  mkdirSync(SALIDA, { recursive: true });
  await page.setViewportSize({ width: 1400, height: 1000 });
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  await page.route(urlIdentidad, (r) => r.fulfill({ body: remoto, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
  await page.addInitScript(() => {
    window.__eventos = [];
    const original = EventTarget.prototype.dispatchEvent;
    EventTarget.prototype.dispatchEvent = function (e) {
      if (e.type.startsWith('ucjc:')) window.__eventos.push({ paso: window.__paso ?? 0, tipo: e.type, detail: structuredClone(e.detail) });
      return original.call(this, e);
    };
  });
  await page.goto(`${TIENDA}?${new URLSearchParams(QUERY)}`);
  for (const t of ['ucjc-identidad', 'ucjc-descubrimiento', 'ucjc-compra', 'ucjc-pedidos']) await expect(page.locator(t)).toBeAttached({ timeout: 20_000 });

  const id = page.locator('ucjc-identidad');
  const paso = (n) => page.evaluate((x) => (window.__paso = x), n);
  const ultimos = (tipo) => page.evaluate((t) => window.__eventos.filter((e) => e.tipo === t).map((e) => e.detail), tipo);
  const lanzar = (tipo, detail) => page.evaluate(([t, d]) => window.dispatchEvent(new CustomEvent(t, { detail: d })), [tipo, detail]);
  const foto = (n) => page.screenshot({ path: fileURLToPath(new URL(`paso-${n}.png`, SALIDA)), fullPage: true });
  const momento = () => new Date().toISOString();
  // Un clic de «Añadir» en Descubrimiento emite @2 y @1 en la misma tarea (como Descubrimiento A en vivo): se lanzan juntos.
  const anadir = (moneda, precio) => page.evaluate(([e2, e1, m, pr]) => {
    const base = { productoId: 'prod-101', nombre: 'Camiseta Técnica UCJC', cantidad: 1 };
    window.dispatchEvent(new CustomEvent(e2, { detail: { ...base, precio: pr, moneda: m } }));
    window.dispatchEvent(new CustomEvent(e1, { detail: { ...base, precio: 19.99 } })); // el @1 lleva el precio en euros
  }, [E.anadir2, E.anadir1, moneda, precio]);
  const linea = async () => (await ultimos(E.carrito2)).at(-1);

  // 1 · Login demo -> sesion-cambiada@1 con usuario
  await paso(1);
  await id.locator('[data-a="demo"]').click();
  await expect.poll(async () => (await ultimos(E.sesion)).at(-1)?.autenticado).toBe(true);
  const usuario = (await ultimos(E.sesion)).at(-1).usuario;
  await foto(1);

  // 2 · EUR · añadir camiseta -> Compra muestra 1 línea
  await paso(2);
  await lanzar(E.moneda, { moneda: 'EUR', momento: momento() });
  await anadir('EUR', 19.99);
  await expect.poll(async () => (await linea())?.lineas.map((l) => l.cantidad)).toEqual([1]);
  await foto(2);

  // 3 · USD · la misma camiseta -> 1 línea, cantidad >= 2, en USD (Opción A)
  await paso(3);
  await lanzar(E.moneda, { moneda: 'USD', momento: momento() });
  await anadir('USD', 21.99);
  await expect.poll(async () => (await linea())?.moneda).toBe('USD');
  await expect.poll(async () => (await linea())?.lineas.map((l) => l.cantidad), { message: 'Opción A: 1 línea, cantidad 2' }).toEqual([2]);
  await foto(3);

  // 3b · Escenario camiseta del profesor: vuelta a EUR y la misma camiseta -> 1 línea, cantidad 3, en EUR
  await paso(3.5);
  await lanzar(E.moneda, { moneda: 'EUR', momento: momento() });
  await anadir('EUR', 19.99);
  await expect.poll(async () => (await linea())?.moneda).toBe('EUR');
  await expect.poll(async () => (await linea())?.lineas.map((l) => l.cantidad), { message: 'Opción A: 1 línea, cantidad 3' }).toEqual([3]);
  await foto('3b');

  // 4 · Confirmar -> pedido-confirmado@2 con una moneda y carrito vacío
  await paso(4);
  const compra = page.locator('ucjc-compra');
  await compra.getByRole('button', { name: /ir a pagar/i }).first().click(); // checkout-iniciado@1
  await compra.getByRole('button', { name: /confirmar pedido/i }).first().click();
  await expect.poll(async () => (await ultimos(E.pedido2)).length).toBeGreaterThan(0);
  const pedido = (await ultimos(E.pedido2)).at(-1);
  expect(typeof pedido.moneda).toBe('string');
  await expect.poll(async () => (await ultimos(E.carrito2)).at(-1)?.totalLineas).toBe(0);
  await foto(4);

  // 5 · Mis pedidos -> Datos emite la lista; Identidad lo refleja en el perfil
  await paso(5);
  await expect.poll(async () => (await ultimos(E.lista2)).some((l) => l.causa === 'pedido' && l.usuarioId === usuario.id)).toBe(true);
  await expect(id.locator('dl.datos')).toContainText(/Pedidos/);
  await foto(5);

  // 6 · Logout -> evento de sesión null, lista con usuario null, Compra sin líneas
  await paso(6);
  await id.locator('[data-a="out"]').click();
  await expect.poll(async () => (await ultimos(E.sesion)).at(-1)?.autenticado).toBe(false);
  await expect.poll(async () => (await ultimos(E.lista2)).some((l) => l.causa === 'logout' && l.usuarioId === null)).toBe(true);
  await foto(6);

  // 7 · Login otra vez -> vuelven sus pedidos (si Datos persiste) y sus últimos vistos
  await paso(7);
  await id.locator('[data-a="demo"]').click();
  await expect.poll(async () => (await ultimos(E.lista2)).some((l) => l.causa === 'login' && l.usuarioId === usuario.id)).toBe(true);
  await foto(7);

  // 8 · Extra: preferencias -> Identidad se traduce y emite preferencias-cambiadas@1; selección -> «Último visto»
  await paso(8);
  await lanzar(E.seleccion, { productoId: 'prod-101', nombre: 'Camiseta Técnica UCJC', precio: 21.99, momento: momento() });
  await expect(id.locator('dl.datos')).toContainText('Camiseta Técnica UCJC');
  await id.locator('[data-pref="idioma"]').selectOption('en');
  await expect.poll(async () => (await ultimos(E.pref)).at(-1)?.idioma).toBe('en');
  await expect(id.locator('h2')).toHaveText('Your account');
  await foto(8);

  const todos = await page.evaluate(() => window.__eventos);
  writeFileSync(new URL('eventos.json', SALIDA), JSON.stringify({ query: QUERY, identidad: 'dist local (v0.3.3)', compraB: ab.compra.variantes.b, eventos: todos }, null, 2));
});
