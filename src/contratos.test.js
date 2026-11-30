// ROL: inspector de contratos (sin red). Reglas que Identidad debe cumplir para convivir con las demás piezas:
//   eventos firmados y presentacion-campus@1. El detail de sesion-cambiada@1 se revisa en nivel1.test.js.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import './main.js';
import { css } from './estilos.js';

const EVT = 'ucjc:identidad:sesion-cambiada@1';
const HEX = /#[0-9a-f]{3,8}\b/gi;
const sinComentarios = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
// Quita cada var(--ucjc-…, reserva) entero, con sus paréntesis anidados: ahí sí puede haber un color a mano.
const sinReservas = (t) => {
  let fuera = '';
  for (let i = 0; i < t.length; i++) {
    if (!t.startsWith('var(--ucjc-', i)) { fuera += t[i]; continue; }
    let n = 0;
    do { if (t[i] === '(') n++; if (t[i] === ')') n--; i++; } while (i < t.length && (n || t[i - 1] !== ')'));
    i--;
  }
  return fuera;
};
const fuentes = readdirSync('src').filter((f) => f.endsWith('.js') && !f.endsWith('.test.js'))
  .map((nombre) => ({ nombre, texto: sinComentarios(readFileSync(`src/${nombre}`, 'utf8')) }));
const montar = () => document.body.appendChild(document.createElement('ucjc-identidad'));

beforeEach(() => {
  document.body.innerHTML = '';
});
afterEach(() => {
  vi.restoreAllMocks();
  delete window.ucjcCampus;
});

describe('eventos', () => {
  it('el código solo nombra eventos firmados de Identidad', () => {
    const nombres = fuentes.flatMap(({ texto }) => texto.match(/ucjc:[\w-]+:[\w-]+(?:@\d+|:v\d+)?/g) ?? []);
    expect([...new Set(nombres)]).toEqual([EVT]);
  });

  it('cargar, entrar y salir solo emite sesion-cambiada@1, una vez por cambio', () => {
    const emitir = vi.spyOn(window, 'dispatchEvent');
    const el = montar();
    el.shadowRoot.querySelector('[data-a="demo"]').click();
    el.shadowRoot.querySelector('[data-a="out"]').click();
    expect(emitir.mock.calls.map(([e]) => e.type).filter((t) => t.startsWith('ucjc:'))).toEqual([EVT, EVT, EVT]);
  });

  it('al desmontarse no deja oyentes en window ni en document', () => {
    const espias = [window, document].map((destino) => ({
      pone: vi.spyOn(destino, 'addEventListener'),
      quita: vi.spyOn(destino, 'removeEventListener'),
    }));
    const el = montar();
    el.shadowRoot.querySelector('[data-a="demo"]').click();
    el.remove();
    for (const { pone, quita } of espias) {
      const quitados = quita.mock.calls.map(([tipo, fn]) => [tipo, fn]);
      for (const [tipo, fn] of pone.mock.calls) expect(quitados).toContainEqual([tipo, fn]);
    }
  });
});

describe('presentacion-campus@1', () => {
  it('ningún !important', () => {
    for (const { nombre, texto } of fuentes) expect(texto, nombre).not.toContain('!important');
  });

  it('en el CSS, los colores a mano solo son reservas de var(--ucjc-*)', () => {
    const fuera = sinReservas(sinComentarios(css));
    expect(fuera.match(HEX) ?? []).toEqual([]);
    expect(fuera).not.toMatch(/\b(?:rgb|hsl)a?\(/i);
  });

  // Excepción conocida: los logos de los proveedores llevan los colores de su marca. No añadir más.
  it('fuera del CSS, los únicos colores a mano son los 8 de los logos', () => {
    const colores = fuentes.filter(({ nombre }) => nombre !== 'estilos.js')
      .flatMap(({ nombre, texto }) => (sinReservas(texto).match(HEX) ?? []).map((color) => `${nombre} ${color}`));
    expect(colores.sort()).toEqual([
      '#00A4EF', '#34A853', '#4285F4', '#7FBA00', '#EA4335', '#F25022', '#FBBC05', '#FFB900',
    ].map((color) => `proveedores.js ${color}`));
  });

  it('comprueba que la versión del campus es "1"', () => {
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    window.ucjcCampus = { version: '1' };
    montar();
    expect(aviso).not.toHaveBeenCalled();
    window.ucjcCampus = { version: '2' };
    montar();
    expect(aviso).toHaveBeenCalledTimes(1);
  });

  it('sin campus avisa, pero sigue funcionando', () => {
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const alCambiar = vi.fn();
    window.addEventListener(EVT, alCambiar);
    const el = montar();
    el.shadowRoot.querySelector('[data-a="demo"]').click();
    window.removeEventListener(EVT, alCambiar);
    expect(aviso).toHaveBeenCalledTimes(1);
    expect(alCambiar.mock.calls.at(-1)[0].detail.autenticado).toBe(true);
  });
});
