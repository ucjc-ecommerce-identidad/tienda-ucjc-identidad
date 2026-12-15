// ROL: inspector de los contratos que Identidad ESCUCHA: carrito-cambiado@1 y checkout-iniciado@1 (los emite Compra).
// Qué comprueba: que con el payload de la ficha la pieza reacciona de forma visible (con y sin sesión), que ignora lo
//   mal formado, que no repinta (no pierde lo escrito ni el foco) y que deja de escuchar al desmontarse.
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import './main.js';
import { carritoValido, checkoutValido } from './entrantes.js';

const CARRITO = 'ucjc:compra:carrito-cambiado@1';
const CHECKOUT = 'ucjc:compra:checkout-iniciado@1';
const PEDIDOS = 'ucjc:datos:lista-pedidos-cambiada@1';
const SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1';
const CARRITO_2 = 'ucjc:compra:carrito-cambiado@2';
const PEDIDOS_2 = 'ucjc:datos:lista-pedidos-cambiada@2';
const linea = { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 2 };
const carrito = (totalLineas = 2, lineas = totalLineas ? [linea] : []) => ({ lineas, totalLineas, momento: '2026-12-09T16:00:00+01:00' });
const checkout = (extra = {}) => ({ totalLineas: 2, totalImporte: 39.98, moneda: 'EUR', momento: '2026-12-09T16:30:00+01:00', ...extra });

const lanzar = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const montar = () => document.body.appendChild(document.createElement('ucjc-identidad'));
const q = (el, s) => el.shadowRoot.querySelector(s);
const entrar = (el) => q(el, '[data-a="demo"]').click();
const aviso = (el) => q(el, 'p[data-ctx]')?.textContent ?? null;
const filas = (el) => [...el.shadowRoot.querySelectorAll('dl.datos .fila[data-ctx]')].map((f) => `${f.querySelector('dt').textContent.trim()} ${f.querySelector('dd').textContent.trim()}`);
const vivo = (el) => el.shadowRoot.getElementById('vivo').textContent;

beforeEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
});
afterEach(() => vi.restoreAllMocks());

describe('carrito-cambiado@1: sin sesión', () => {
  it('avisa en el login de que hay productos y hay que iniciar sesión', () => {
    const el = montar();
    expect(aviso(el)).toBeNull();
    lanzar(CARRITO, carrito(2));
    expect(aviso(el)).toBe('Tienes 2 unidades en el carrito: inicia sesión para comprar.');
  });

  it('usa el singular con una unidad y se actualiza al cambiar', () => {
    const el = montar();
    lanzar(CARRITO, carrito(1, [{ ...linea, cantidad: 1 }]));
    expect(aviso(el)).toContain('1 unidad en el carrito');
    lanzar(CARRITO, carrito(3));
    expect(aviso(el)).toContain('3 unidades');
    expect(el.shadowRoot.querySelectorAll('p[data-ctx]').length).toBe(1);
  });

  it('el aviso se quita cuando el carrito se vacía', () => {
    const el = montar();
    lanzar(CARRITO, carrito(2));
    lanzar(CARRITO, carrito(0));
    expect(aviso(el)).toBeNull();
  });

  it('un carrito que llega antes de que se pinte el login ya sale al pintarlo', () => {
    const el = montar();
    lanzar(CARRITO, carrito(2));
    q(el, '[data-a="ir-registro"]').click();
    q(el, '[data-a="ir-login"]').click();
    expect(aviso(el)).toContain('2 unidades');
  });

  it('no repinta: lo escrito y el foco se quedan donde estaban', () => {
    const el = montar();
    const email = q(el, '[data-f="email"]');
    email.value = 'ana@alumno.ucjc.edu';
    email.focus();
    lanzar(CARRITO, carrito(2));
    expect(q(el, '[data-f="email"]')).toBe(email);
    expect(email.value).toBe('ana@alumno.ucjc.edu');
    expect(el.shadowRoot.activeElement).toBe(email);
  });
});

describe('carrito-cambiado@1: con sesión', () => {
  it('añade al perfil una fila «Carrito» con las unidades', () => {
    const el = montar();
    entrar(el);
    lanzar(CARRITO, carrito(2));
    expect(filas(el)).toEqual(['Carrito 2 unidades']);
    lanzar(CARRITO, carrito(0));
    expect(filas(el)).toEqual([]);
  });

  it('un carrito recibido antes de entrar aparece en el perfil al entrar', () => {
    const el = montar();
    lanzar(CARRITO, carrito(2));
    entrar(el);
    expect(filas(el)).toEqual(['Carrito 2 unidades']);
  });

  it('el aviso del login desaparece al entrar', () => {
    const el = montar();
    lanzar(CARRITO, carrito(2));
    entrar(el);
    expect(aviso(el)).toBeNull();
  });
});

describe('checkout-iniciado@1: sin sesión', () => {
  it('desde el registro abre el inicio de sesión con el aviso, el cursor en el email y lo anuncia', () => {
    const el = montar();
    q(el, '[data-a="ir-registro"]').click();
    lanzar(CHECKOUT, checkout());
    expect(q(el, '#titulo-login')).not.toBeNull();
    expect(aviso(el)).toBe('Para completar tu pedido (2 unidades · 39,98 EUR) inicia sesión.');
    expect(el.shadowRoot.activeElement?.id).toBe('email');
    expect(vivo(el)).toBe('Para completar tu pedido, inicia sesión.');
  });

  it('trae la pieza a la vista (scrollIntoView) aunque la persona esté mirando otra parte de la tienda', () => {
    const el = montar();
    el.scrollIntoView = vi.fn();
    lanzar(CHECKOUT, checkout());
    expect(el.scrollIntoView).toHaveBeenCalledTimes(1);
    expect(el.shadowRoot.activeElement?.id).toBe('email');
  });

  it('lo que ya estaba escrito en el registro pasa al email del login', () => {
    const el = montar();
    q(el, '[data-a="ir-registro"]').click();
    q(el, '[data-f="reg-email"]').value = 'ana@alumno.ucjc.edu';
    lanzar(CHECKOUT, checkout());
    expect(q(el, '[data-f="email"]').value).toBe('ana@alumno.ucjc.edu');
  });

  it('si ya está en el login muestra el aviso y no le roba el foco', () => {
    const el = montar();
    const email = q(el, '[data-f="email"]');
    email.focus();
    lanzar(CHECKOUT, checkout());
    expect(aviso(el)).toContain('inicia sesión');
    expect(el.shadowRoot.activeElement).toBe(email);
  });

  it('el pago en curso manda sobre el aviso del carrito', () => {
    const el = montar();
    lanzar(CARRITO, carrito(2));
    lanzar(CHECKOUT, checkout());
    expect(aviso(el)).toContain('Para completar tu pedido');
  });
});

describe('checkout-iniciado@1: con sesión', () => {
  it('muestra «Pago en curso» con unidades e importe en la moneda, y lo anuncia', () => {
    const el = montar();
    entrar(el);
    lanzar(CHECKOUT, checkout({ totalImporte: 12345.5, moneda: 'USD' }));
    expect(filas(el)).toEqual(['Pago en curso 2 uds · 12.345,50 USD']);
    expect(vivo(el)).toBe('Pago en curso: 2 uds · 12.345,50 USD.');
  });

  it('no repinta el perfil (los desplegables siguen siendo los mismos)', () => {
    const el = montar();
    entrar(el);
    const sel = q(el, '[data-pref="idioma"]');
    lanzar(CHECKOUT, checkout());
    expect(q(el, '[data-pref="idioma"]')).toBe(sel);
  });

  it('el pago se quita cuando el carrito se vacía (pedido confirmado)', () => {
    const el = montar();
    entrar(el);
    lanzar(CARRITO, carrito(2));
    lanzar(CHECKOUT, checkout());
    expect(filas(el)).toHaveLength(2);
    lanzar(CARRITO, carrito(0));
    expect(filas(el)).toEqual([]);
  });

  it('al cerrar sesión el pago en curso se olvida', () => {
    const el = montar();
    entrar(el);
    lanzar(CHECKOUT, checkout());
    q(el, '[data-a="out"]').click();
    expect(aviso(el)).toBeNull();
    entrar(el);
    expect(filas(el)).toEqual([]);
  });

  it('un pago en curso sigue ahí tras iniciar sesión desde el aviso', () => {
    const el = montar();
    lanzar(CHECKOUT, checkout());
    entrar(el);
    expect(filas(el)).toEqual(['Pago en curso 2 uds · 39,98 EUR']);
  });
});

describe('mensajes mal formados', () => {
  it('se ignoran sin romper ni cambiar nada', () => {
    const el = montar();
    const antes = el.shadowRoot.getElementById('raiz').innerHTML;
    for (const d of [undefined, null, 5, 'texto', {}, carrito(-1), { ...carrito(1), lineas: 'no' }, carrito(1, [{ ...linea, cantidad: 0 }]), carrito(1, [{ nombre: 'x' }])]) {
      expect(() => lanzar(CARRITO, d)).not.toThrow();
    }
    for (const d of [undefined, null, {}, checkout({ totalLineas: 0 }), checkout({ totalImporte: -1 }), checkout({ moneda: 'euro' }), checkout({ totalImporte: '39' })]) {
      expect(() => lanzar(CHECKOUT, d)).not.toThrow();
    }
    expect(el.shadowRoot.getElementById('raiz').innerHTML).toBe(antes);
  });

  it('las funciones de validación devuelven null o los datos limpios', () => {
    expect(carritoValido(carrito(2))).toEqual({ totalLineas: 2 });
    expect(carritoValido(carrito(0))).toEqual({ totalLineas: 0 });
    expect(carritoValido(null)).toBeNull();
    expect(checkoutValido(checkout())).toEqual({ totalLineas: 2, totalImporte: 39.98, moneda: 'EUR' });
    expect(checkoutValido(checkout({ moneda: 'GBP' })).moneda).toBe('GBP');
    expect(checkoutValido(undefined)).toBeNull();
  });
});

describe('dejar de escuchar', () => {
  it('al desmontar quita los dos oyentes y ya no reacciona', () => {
    const quita = vi.spyOn(window, 'removeEventListener');
    const el = montar();
    el.remove();
    const quitados = quita.mock.calls.map(([tipo]) => tipo);
    expect(quitados).toContain(CARRITO);
    expect(quitados).toContain(CHECKOUT);
    expect(() => { lanzar(CARRITO, carrito(2)); lanzar(CHECKOUT, checkout()); }).not.toThrow();
    expect(aviso(el)).toBeNull();
  });

  it('al volver a montarse escucha una sola vez (sin oyentes duplicados)', () => {
    const el = montar();
    el.remove();
    document.body.appendChild(el);
    lanzar(CARRITO, carrito(2));
    expect(el.shadowRoot.querySelectorAll('p[data-ctx]').length).toBe(1);
  });

  it('con el campus presente usa ucjcCampus.escuchar y quita lo que puso', () => {
    const quitar = vi.fn();
    const escuchar = vi.fn(() => quitar);
    window.ucjcCampus = { version: '1', escuchar };
    const el = montar();
    expect(escuchar.mock.calls.map(([n]) => n).sort()).toEqual([CARRITO, CHECKOUT, PEDIDOS, SELECCION, CARRITO_2, PEDIDOS_2].sort());
    el.remove();
    expect(quitar).toHaveBeenCalledTimes(6);
    delete window.ucjcCampus;
  });
});
