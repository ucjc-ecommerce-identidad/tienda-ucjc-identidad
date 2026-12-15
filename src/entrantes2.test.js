// ROL: inspector de los contratos que Identidad ESCUCHA de Datos y Descubrimiento:
//   lista-pedidos-cambiada@1 y seleccion-cambiada@1.
// Qué comprueba: que con el payload de la ficha la pieza reacciona de forma visible en el perfil, que ignora lo mal
//   formado y lo que es de otra persona, que no repinta y que deja de escuchar al desmontarse.
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import './main.js';
import { pedidosValido, seleccionValida } from './entrantes.js';

const PEDIDOS = 'ucjc:datos:lista-pedidos-cambiada@1';
const SELECCION = 'ucjc:descubrimiento:seleccion-cambiada@1';
const pedidos = (extra = {}) => ({ usuarioId: 'u-demo', totalPedidos: 3, ultimoPedidoId: 'PED-2026-1101', momento: '2026-12-09T16:25:00+01:00', ...extra });
const seleccion = (extra = {}) => ({ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, momento: '2026-12-09T16:35:00+01:00', ...extra });
const cerrada = { productoId: null, nombre: null, precio: null, momento: '2026-12-09T16:36:00+01:00' };

const lanzar = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const montar = () => document.body.appendChild(document.createElement('ucjc-identidad'));
const q = (el, s) => el.shadowRoot.querySelector(s);
const entrar = (el) => q(el, '[data-a="demo"]').click(); // la cuenta demo tiene id «u-demo»
const filas = (el) => [...el.shadowRoot.querySelectorAll('dl.datos .fila[data-ctx]')].map((f) => `${f.querySelector('dt').textContent.trim()} ${f.querySelector('dd').textContent.trim()}`);

beforeEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
});
afterEach(() => vi.restoreAllMocks());

describe('lista-pedidos-cambiada@1', () => {
  it('con sesión muestra «Pedidos: N» si la lista es de quien ha entrado', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS, pedidos());
    expect(filas(el)).toEqual(['Pedidos 3 pedidos']);
  });

  it('usa el singular y se actualiza cuando cambia la lista', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS, pedidos({ totalPedidos: 1 }));
    expect(filas(el)).toEqual(['Pedidos 1 pedido']);
    lanzar(PEDIDOS, pedidos({ totalPedidos: 4 }));
    expect(filas(el)).toEqual(['Pedidos 4 pedidos']);
  });

  it('con la lista vacía (cero pedidos) no muestra la fila', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS, pedidos());
    lanzar(PEDIDOS, pedidos({ totalPedidos: 0, ultimoPedidoId: null }));
    expect(filas(el)).toEqual([]);
  });

  it('al cerrar sesión Datos manda usuarioId null y la fila desaparece', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS, pedidos());
    lanzar(PEDIDOS, { usuarioId: null, totalPedidos: 0, ultimoPedidoId: null, momento: '2026-12-09T16:26:00+01:00' });
    expect(filas(el)).toEqual([]);
  });

  it('ignora la lista de otra persona', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS, pedidos({ usuarioId: 'u-otra' }));
    expect(filas(el)).toEqual([]);
  });

  it('no enseña pedidos de la sesión anterior: al cerrar y volver a entrar hay que esperar a Datos', () => {
    const el = montar();
    entrar(el);
    lanzar(PEDIDOS, pedidos());
    q(el, '[data-a="out"]').click();
    entrar(el);
    expect(filas(el)).toEqual([]);
  });

  it('una lista recibida antes de entrar sale al entrar, solo si es de esa persona', () => {
    const el = montar();
    lanzar(PEDIDOS, pedidos());
    entrar(el);
    expect(filas(el)).toEqual(['Pedidos 3 pedidos']);
  });

  it('no repinta el perfil', () => {
    const el = montar();
    entrar(el);
    const sel = q(el, '[data-pref="idioma"]');
    lanzar(PEDIDOS, pedidos());
    expect(q(el, '[data-pref="idioma"]')).toBe(sel);
  });

  it('se ignoran los mensajes mal formados', () => {
    const el = montar();
    entrar(el);
    for (const d of [undefined, null, {}, pedidos({ totalPedidos: -1 }), pedidos({ totalPedidos: '3' }), pedidos({ usuarioId: 5 }), pedidos({ ultimoPedidoId: 7 })]) {
      expect(() => lanzar(PEDIDOS, d)).not.toThrow();
    }
    expect(filas(el)).toEqual([]);
    expect(pedidosValido(pedidos())).toEqual({ usuarioId: 'u-demo', totalPedidos: 3 });
  });
});

describe('seleccion-cambiada@1', () => {
  it('con sesión muestra «Último visto» con el nombre del producto', () => {
    const el = montar();
    entrar(el);
    lanzar(SELECCION, seleccion());
    expect(filas(el)).toEqual(['Último visto Camiseta UCJC']);
  });

  it('cambia al abrir otro producto', () => {
    const el = montar();
    entrar(el);
    lanzar(SELECCION, seleccion());
    lanzar(SELECCION, seleccion({ productoId: 'prod-202', nombre: 'Taza UCJC', precio: 8 }));
    expect(filas(el)).toEqual(['Último visto Taza UCJC', 'Vistos antes Camiseta UCJC']);
  });

  it('al cerrar la ficha (todo null) se queda con el último visto', () => {
    const el = montar();
    entrar(el);
    lanzar(SELECCION, seleccion());
    lanzar(SELECCION, cerrada);
    expect(filas(el)).toEqual(['Último visto Camiseta UCJC']);
  });

  it('lo visto antes de entrar sale en el perfil al entrar', () => {
    const el = montar();
    lanzar(SELECCION, seleccion());
    entrar(el);
    expect(filas(el)).toEqual(['Último visto Camiseta UCJC']);
  });

  it('al cerrar sesión desaparece de la pantalla y vuelve al entrar la misma persona', () => {
    const el = montar();
    entrar(el);
    lanzar(SELECCION, seleccion());
    q(el, '[data-a="out"]').click();
    expect(el.shadowRoot.querySelector('dl.datos')).toBeNull();
    entrar(el);
    expect(filas(el)).toEqual(['Último visto Camiseta UCJC']);
  });

  it('sobrevive a recargar la página (F5): se guarda en el navegador por cuenta', () => {
    const el = montar();
    entrar(el);
    lanzar(SELECCION, seleccion());
    el.remove(); // F5: la pieza se va y vuelve a montarse sin sesión
    const otra = montar();
    expect(otra.shadowRoot.querySelector('dl.datos')).toBeNull();
    entrar(otra);
    expect(filas(otra)).toEqual(['Último visto Camiseta UCJC']);
    expect(JSON.parse(localStorage.getItem('ucjc-identidad:vistos:u-demo'))).toEqual([{ productoId: 'prod-101', nombre: 'Camiseta UCJC' }]);
  });

  it('otra persona no ve los vistos de la anterior', () => {
    const el = montar();
    entrar(el);
    lanzar(SELECCION, seleccion());
    q(el, '[data-a="out"]').click();
    q(el, '[data-f="email"]').value = 'juan.perez@alumno.ucjc.edu';
    q(el, '[data-f="password"]').value = 'juan123';
    q(el, 'form').dispatchEvent(new Event('submit', { cancelable: true }));
    expect(q(el, 'p.nombre')).not.toBeNull();
    expect(filas(el)).toEqual([]);
  });

  it('guarda como mucho 4, sin repetir, y el más reciente primero', () => {
    const el = montar();
    entrar(el);
    for (const [id, nombre] of [['p1', 'Uno'], ['p2', 'Dos'], ['p3', 'Tres'], ['p4', 'Cuatro'], ['p5', 'Cinco'], ['p3', 'Tres']]) {
      lanzar(SELECCION, seleccion({ productoId: id, nombre }));
    }
    expect(filas(el)).toEqual(['Último visto Tres', 'Vistos antes Cinco, Cuatro, Dos']);
  });

  it('un historial guardado corrupto no rompe la pieza', () => {
    localStorage.setItem('ucjc-identidad:vistos:u-demo', '{no es json');
    const el = montar();
    expect(() => entrar(el)).not.toThrow();
    expect(filas(el)).toEqual([]);
  });

  it('el nombre del producto se escapa (no entra HTML de otra pieza)', () => {
    const el = montar();
    entrar(el);
    lanzar(SELECCION, seleccion({ nombre: '<img src=x onerror=alert(1)>' }));
    expect(el.shadowRoot.querySelector('dl.datos img')).toBeNull();
    expect(filas(el)[0]).toContain('<img src=x');
  });

  it('se ignoran los mensajes mal formados', () => {
    const el = montar();
    entrar(el);
    for (const d of [undefined, null, {}, seleccion({ nombre: null }), seleccion({ precio: '19' }), seleccion({ precio: -1 }), { ...cerrada, nombre: 'x' }]) {
      expect(() => lanzar(SELECCION, d)).not.toThrow();
    }
    expect(filas(el)).toEqual([]);
    expect(seleccionValida(seleccion())).toEqual({ productoId: 'prod-101', nombre: 'Camiseta UCJC' });
    expect(seleccionValida(cerrada)).toEqual({ productoId: null });
  });
});

describe('dejar de escuchar', () => {
  it('al desmontar quita también estos dos oyentes', () => {
    const quita = vi.spyOn(window, 'removeEventListener');
    const el = montar();
    el.remove();
    const quitados = quita.mock.calls.map(([tipo]) => tipo);
    expect(quitados).toContain(PEDIDOS);
    expect(quitados).toContain(SELECCION);
  });
});
