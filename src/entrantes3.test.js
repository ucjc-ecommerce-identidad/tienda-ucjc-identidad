// ROL: inspector de los contratos @2 que Identidad ESCUCHA (firmados el 14/12): carrito-cambiado@2 y lista-pedidos-cambiada@2.
// Qué comprueba: que reaccionan igual que el @1 con el payload de la ficha, que el @1 sigue funcionando, que un mensaje sin
//   `moneda`, con `causa` rara o con `revision` vieja se ignora (regla 5: eco viejo) y que deja de escuchar al desmontarse.
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import './main.js';
import { carrito2Valido, pedidos2Valido } from './entrantes.js';

const CARRITO_1 = 'ucjc:compra:carrito-cambiado@1';
const CARRITO_2 = 'ucjc:compra:carrito-cambiado@2';
const PEDIDOS_1 = 'ucjc:datos:lista-pedidos-cambiada@1';
const PEDIDOS_2 = 'ucjc:datos:lista-pedidos-cambiada@2';
const linea = { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 21.99, cantidad: 2 };
const carrito2 = (extra = {}) => ({ lineas: [linea], totalLineas: 2, moneda: 'USD', momento: '2026-12-14T13:00:00+01:00', ...extra });
const pedidos2 = (extra = {}) => ({ usuarioId: 'u-demo', totalPedidos: 2, ultimoPedidoId: 'PED-2026-1214', momento: '2026-12-14T16:00:00+01:00', causa: 'pedido', revision: 4, ...extra });

const lanzar = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const montar = () => document.body.appendChild(document.createElement('ucjc-identidad'));
const q = (el, s) => el.shadowRoot.querySelector(s);
const entrar = (el) => q(el, '[data-a="demo"]').click(); // la cuenta demo tiene id «u-demo»
const aviso = (el) => q(el, 'p[data-ctx]')?.textContent ?? null;
const filas = (el) => [...el.shadowRoot.querySelectorAll('dl.datos .fila[data-ctx]')].map((f) => `${f.querySelector('dt').textContent.trim()} ${f.querySelector('dd').textContent.trim()}`);

beforeEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
});
afterEach(() => vi.restoreAllMocks());

describe('carrito-cambiado@2', () => {
  it('sin sesión avisa en el login, igual que el @1', () => {
    const el = montar();
    lanzar(CARRITO_2, carrito2());
    expect(aviso(el)).toBe('Tienes 2 unidades en el carrito: inicia sesión para comprar.');
  });

  it('con sesión pone la fila «Carrito» y se quita con el carrito vacío', () => {
    const el = montar();
    entrar(el);
    lanzar(CARRITO_2, carrito2());
    expect(filas(el)).toEqual(['Carrito 2 unidades']);
    lanzar(CARRITO_2, carrito2({ lineas: [], totalLineas: 0, moneda: 'EUR' }));
    expect(filas(el)).toEqual([]);
  });

  it('el @1 sigue funcionando y los dos conviven (Compra puede mandar ambos)', () => {
    const el = montar();
    entrar(el);
    lanzar(CARRITO_1, { lineas: [linea], totalLineas: 2, momento: 'x' });
    lanzar(CARRITO_2, carrito2({ lineas: [linea, { ...linea, productoId: 'p2' }], totalLineas: 3 }));
    expect(filas(el)).toEqual(['Carrito 3 unidades']);
  });

  it('sin moneda, o con una moneda mal escrita, se ignora (en el @2 es obligatoria)', () => {
    const el = montar();
    const { moneda, ...sinMoneda } = carrito2();
    for (const d of [sinMoneda, carrito2({ moneda: 'euro' }), carrito2({ moneda: null }), carrito2({ moneda: 5 })]) lanzar(CARRITO_2, d);
    expect(aviso(el)).toBeNull();
  });

  it('un @2 mal formado no rompe nada', () => {
    montar();
    for (const d of [undefined, null, {}, carrito2({ totalLineas: -1 }), carrito2({ lineas: 'no' }), carrito2({ lineas: [{ nombre: 'x' }] })]) {
      expect(() => lanzar(CARRITO_2, d)).not.toThrow();
    }
    expect(carrito2Valido(carrito2())).toEqual({ totalLineas: 2, moneda: 'USD' });
    expect(carrito2Valido(null)).toBeNull();
  });
});

describe('lista-pedidos-cambiada@2', () => {
  it('con sesión muestra «Pedidos» si la lista es del usuario', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS_2, pedidos2());
    expect(filas(el)).toEqual(['Pedidos 2 pedidos']);
  });

  it('una revisión mayor actualiza la lista', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS_2, pedidos2({ revision: 4, totalPedidos: 2 }));
    lanzar(PEDIDOS_2, pedidos2({ revision: 5, totalPedidos: 3 }));
    expect(filas(el)).toEqual(['Pedidos 3 pedidos']);
  });

  it('una revisión menor o igual a la última es un eco viejo y se ignora', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS_2, pedidos2({ revision: 5, totalPedidos: 3 }));
    lanzar(PEDIDOS_2, pedidos2({ revision: 4, totalPedidos: 9 }));
    lanzar(PEDIDOS_2, pedidos2({ revision: 5, totalPedidos: 8 }));
    expect(filas(el)).toEqual(['Pedidos 3 pedidos']);
  });

  it('cada usuario lleva su propia serie de revisiones', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS_2, pedidos2({ usuarioId: 'u-otra', revision: 9 }));
    lanzar(PEDIDOS_2, pedidos2({ revision: 1, totalPedidos: 2 }));
    expect(filas(el)).toEqual(['Pedidos 2 pedidos']);
  });

  it('el logout (usuarioId null) lleva una serie aparte y vacía la lista', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS_2, pedidos2({ revision: 4 }));
    lanzar(PEDIDOS_2, { usuarioId: null, totalPedidos: 0, ultimoPedidoId: null, momento: 'x', causa: 'logout', revision: 1 });
    expect(filas(el)).toEqual([]);
  });

  it('el logout repetido con la misma revisión es un eco y se ignora; uno posterior sí vale', () => {
    const el = montar();
    entrar(el);
    const logout = (revision) => ({ usuarioId: null, totalPedidos: 0, ultimoPedidoId: null, momento: 'x', causa: 'logout', revision });
    lanzar(PEDIDOS_2, logout(2));
    lanzar(PEDIDOS_2, pedidos2({ revision: 1 }));
    lanzar(PEDIDOS_2, logout(2)); // misma revisión que la ya vista de la serie null: eco viejo, no vacía la lista
    expect(filas(el)).toEqual(['Pedidos 2 pedidos']);
    lanzar(PEDIDOS_2, logout(3));
    expect(filas(el)).toEqual([]);
  });

  it('una lista de otra persona no se muestra', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS_2, pedidos2({ usuarioId: 'u-otra' }));
    expect(filas(el)).toEqual([]);
  });

  it('se aceptan las cuatro causas del contrato y se ignora cualquier otra', () => {
    for (const causa of ['carga', 'login', 'pedido', 'logout']) expect(pedidos2Valido(pedidos2({ causa }))).not.toBeNull();
    expect(pedidos2Valido(pedidos2({ causa: 'otra' }))).toBeNull();
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS_2, pedidos2({ causa: 'otra', revision: 50 }));
    expect(filas(el)).toEqual([]);
    expect(pedidos2Valido(pedidos2())).toEqual({ usuarioId: 'u-demo', totalPedidos: 2, causa: 'pedido', revision: 4 });
  });

  it('sin causa o sin revisión (o con una inválida) se ignora', () => {
    const el = montar();
    entrar(el);
    const { causa, ...sinCausa } = pedidos2();
    const { revision, ...sinRevision } = pedidos2();
    for (const d of [sinCausa, sinRevision, pedidos2({ revision: 0 }), pedidos2({ revision: 1.5 }), pedidos2({ revision: '3' }), pedidos2({ causa: null })]) {
      lanzar(PEDIDOS_2, d);
    }
    expect(filas(el)).toEqual([]);
  });

  it('el @1 sigue funcionando (no lleva revisión)', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS_1, { usuarioId: 'u-demo', totalPedidos: 1, ultimoPedidoId: 'P', momento: 'x' });
    expect(filas(el)).toEqual(['Pedidos 1 pedido']);
  });

  it('un @2 mal formado no rompe nada', () => {
    montar();
    for (const d of [undefined, null, {}, pedidos2({ totalPedidos: -1 }), pedidos2({ usuarioId: 5 })]) {
      expect(() => lanzar(PEDIDOS_2, d)).not.toThrow();
    }
  });

  it('no repinta el perfil', () => {
    const el = montar();
    entrar(el);
    const sel = q(el, '[data-pref="idioma"]');
    lanzar(PEDIDOS_2, pedidos2());
    expect(q(el, '[data-pref="idioma"]')).toBe(sel);
  });
});

describe('dejar de escuchar los @2', () => {
  it('al desmontar quita los dos oyentes', () => {
    const quita = vi.spyOn(window, 'removeEventListener');
    const el = montar();
    el.remove();
    const quitados = quita.mock.calls.map(([tipo]) => tipo);
    expect(quitados).toContain(CARRITO_2);
    expect(quitados).toContain(PEDIDOS_2);
  });
});
