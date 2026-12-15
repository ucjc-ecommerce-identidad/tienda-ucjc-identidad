// ROL: inspector de integración. Abre la tienda real del profesor, cambia SOLO el remote.js de Identidad A por
//   nuestro dist/remote.js y comprueba que las demás piezas publicadas siguen funcionando con él.
// Las combinaciones salen del manifest en vivo: si entra una variante nueva, se prueba sola.
// Qué no hace: no publica nada y no comprueba los fallos propios de otras piezas.
//   El producto se añade con el evento firmado anadir-al-carrito@1, no con los botones de Descubrimiento:
//   así un cambio de diseño de otro equipo no hace fallar nuestros tests.
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const TIENDA = 'https://cesar-andress.github.io/tienda-ucjc-shell/';
const SESION = 'ucjc:identidad:sesion-cambiada@1';
const ANADIR = 'ucjc:descubrimiento:anadir-al-carrito@1';
const PEDIDO = 'ucjc:compra:pedido-confirmado@1 o @2';
const PIEZAS = { identidad: 'ucjc-identidad', descubrimiento: 'ucjc-descubrimiento', compra: 'ucjc-compra', datos: 'ucjc-pedidos' };

const remoto = readFileSync(new URL('../dist/remote.js', import.meta.url), 'utf8');
const respuesta = await fetch(`${TIENDA}manifest.json`, { cache: 'no-store' });
if (!respuesta.ok) throw new Error(`No se puede leer el manifest de la tienda (${respuesta.status})`);
const { ab } = await respuesta.json();
const letras = (pieza) => Object.keys(ab[pieza].variantes);
const urlIdentidad = ab.identidad.variantes.a.url;

const combinaciones = letras('descubrimiento').flatMap((descubrimiento) =>
  letras('compra').flatMap((compra) => letras('datos').map((datos) => ({ descubrimiento, compra, datos }))));
const porDefecto = { descubrimiento: ab.descubrimiento.defecto, compra: ab.compra.defecto, datos: ab.datos.defecto };

async function abrir(page, combinacion) {
  let servido = 0;
  const errores = [];
  page.on('pageerror', (e) => {
    if (e.stack?.includes(urlIdentidad)) errores.push(e.message); // solo los errores de nuestra pieza
  });
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  await page.route(urlIdentidad, (r) => {
    servido++;
    return r.fulfill({ body: remoto, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } });
  });
  await page.addInitScript(() => {
    window.__eventos = [];
    const original = EventTarget.prototype.dispatchEvent;
    EventTarget.prototype.dispatchEvent = function (e) {
      if (e.type.startsWith('ucjc:')) window.__eventos.push({ tipo: e.type, detail: structuredClone(e.detail) });
      return original.call(this, e);
    };
  });
  await page.goto(`${TIENDA}?${new URLSearchParams({ identidad: 'a', ...combinacion })}`);
  for (const [pieza, etiqueta] of Object.entries(PIEZAS)) {
    await expect(page.locator(etiqueta), `la pieza ${pieza} no ha cargado en la tienda`).toBeAttached({ timeout: 20_000 });
  }
  expect(servido, 'la tienda no ha cargado nuestro dist/remote.js').toBe(1);

  const identidad = page.locator(PIEZAS.identidad);
  const compra = page.locator(PIEZAS.compra);
  // Cada Compra nombra el botón final a su manera: «Confirmar pedido» (B y C) o «Tramitar pedido» (A).
  const confirmar = compra.getByRole('button', { name: /confirmar pedido|tramitar pedido/i });
  const irAPagar = compra.getByRole('button', { name: /ir a pagar/i });
  // Desde la práctica final B y C piden «Ir a pagar» (checkout-iniciado@1) antes de dejar confirmar.
  const abrirPago = async () => {
    const listo = (await confirmar.count()) && (await confirmar.first().isEnabled());
    if (!listo && (await irAPagar.count()) && (await irAPagar.first().isEnabled())) await irAPagar.first().click();
    await page.waitForTimeout(200);
  };
  // Pedidos confirmados por @1 o @2 (los dos están firmados; B emite ambos y C solo @2), uno por pedidoId.
  const confirmados = () => page.evaluate(() => {
    const porId = new Map();
    for (const e of window.__eventos) if (/^ucjc:compra:pedido-confirmado@[12]$/.test(e.tipo)) porId.set(e.detail.pedidoId, e.detail);
    return [...porId.values()];
  });
  const eventos = (tipo) => page.evaluate((t) => window.__eventos.filter((e) => e.tipo === t).map((e) => e.detail), tipo);
  return {
    identidad,
    eventos,
    errores,
    pulsar: (accion) => identidad.locator(`[data-a="${accion}"]`).click(),
    anadir: () => page.evaluate((tipo) => window.dispatchEvent(new CustomEvent(tipo, {
      detail: { productoId: 'prod-101', nombre: 'Camiseta Técnica UCJC', precio: 19.99, cantidad: 1 },
    })), ANADIR),
    // Recorre los pasos de pago de la Compra que toque (ir a pagar, tramitar, confirmar) y devuelve el pedido emitido.
    comprar: async () => {
      const antes = (await confirmados()).length;
      for (let intento = 0; intento < 3 && (await confirmados()).length === antes; intento++) {
        await abrirPago();
        const final = compra.getByRole('button', { name: /confirmar pedido/i });
        const boton = (await final.count()) && (await final.first().isEnabled()) ? final.first() : confirmar.first();
        await boton.click();
        await page.waitForTimeout(500);
      }
      await expect.poll(async () => (await confirmados()).length, { message: `Compra no emite ${PEDIDO}` }).toBe(antes + 1);
      return (await confirmados()).at(-1);
    },
    // Sin sesión: el botón está desactivado o, si se puede pulsar, no sale ningún pedido.
    noDejaComprar: async () => {
      const antes = (await confirmados()).length;
      await abrirPago();
      if ((await confirmar.count()) && (await confirmar.first().isEnabled())) await confirmar.first().click();
      await page.waitForTimeout(300);
      expect((await confirmados()).length, 'Compra ha confirmado un pedido sin sesión').toBe(antes);
    },
  };
}

test.describe('Identidad local con cada combinación de la tienda', () => {
  for (const c of combinaciones) {
    const nombre = `Descubrimiento ${c.descubrimiento} · Compra ${c.compra} · Datos ${c.datos}`.replace(/ ([a-z])(?= ·|$)/g, (_, l) => ` ${l.toUpperCase()}`);
    test(nombre, async ({ page }) => {
      const t = await abrir(page, c);
      const pedidos = page.locator(PIEZAS.datos);

      // Al cargar avisa de que no hay sesión y Compra no deja confirmar.
      expect((await t.eventos(SESION))[0]).toMatchObject({ autenticado: false, usuario: null });
      await t.anadir();
      await t.noDejaComprar();

      // Con la cuenta demo, el pedido lleva su id y llega a Datos.
      await t.pulsar('demo');
      const demo = (await t.eventos(SESION)).at(-1);
      expect(demo).toMatchObject({ autenticado: true, usuario: { id: 'u-demo', email: 'demo@alumno.ucjc.edu' } });
      const primero = await t.comprar();
      expect(primero.usuarioId).toBe(demo.usuario.id);
      await expect(pedidos).toContainText(primero.pedidoId);

      // Al salir, Compra vuelve a bloquear la confirmación.
      await t.pulsar('out');
      expect((await t.eventos(SESION)).at(-1)).toMatchObject({ autenticado: false, usuario: null });
      await t.anadir();
      await t.noDejaComprar();

      // Al entrar con otro usuario, el pedido es suyo y no del anterior.
      await t.identidad.locator('[data-f="email"]').fill('juan.perez@alumno.ucjc.edu');
      await t.identidad.locator('[data-f="password"]').fill('juan123');
      await t.identidad.locator('[data-f="password"]').press('Enter');
      await expect.poll(async () => (await t.eventos(SESION)).at(-1).usuario?.id).toBe('u-juanperez');
      const segundo = await t.comprar();
      expect(segundo.usuarioId).toBe('u-juanperez');
      await expect(pedidos).toContainText(segundo.pedidoId);

      expect(t.errores, 'errores de JavaScript en Identidad').toEqual([]);
    });
  }
});

test.describe('Identidad local y el shell', () => {
  test('al quitar y volver a poner la pieza, la sesión sigue y se puede comprar', async ({ page }) => {
    const t = await abrir(page, porDefecto);
    await t.pulsar('demo');
    await page.evaluate((etiqueta) => {
      const el = document.querySelector(etiqueta);
      const padre = el.parentNode;
      el.remove();
      padre.append(el);
    }, PIEZAS.identidad);
    expect((await t.eventos(SESION)).at(-1)).toMatchObject({ autenticado: true, usuario: { id: 'u-demo' } });
    await t.anadir();
    expect((await t.comprar()).usuarioId).toBe('u-demo');
    expect(t.errores).toEqual([]);
  });

  test('los colores cambian cuando el shell cambia --ucjc-brand', async ({ page }) => {
    await abrir(page, porDefecto);
    const usaLaMarca = () => page.evaluate((etiqueta) =>
      [...document.querySelector(etiqueta).shadowRoot.querySelectorAll('*')].some((el) => {
        const s = getComputedStyle(el);
        return [s.color, s.backgroundColor].includes('rgb(1, 2, 3)');
      }), PIEZAS.identidad);
    expect(await usaLaMarca()).toBe(false);
    await page.evaluate(() => document.documentElement.style.setProperty('--ucjc-brand', 'rgb(1, 2, 3)'));
    await expect.poll(usaLaMarca, { message: 'ningún elemento usa var(--ucjc-brand)' }).toBe(true);
  });
});
