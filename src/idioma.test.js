// ROL: inspector del idioma de la interfaz propia de Identidad (fallo de la evaluación entre pares del 15/12:
//   «al cambiar de idioma solo se dispara el evento, pero la interfaz no se traduce ni se guarda la preferencia»).
// Qué comprueba: que al elegir English la tarjeta se traduce al momento, que la preferencia se guarda y manda también en el
//   login tras cerrar sesión y tras recargar (F5), que los errores y anuncios salen en ese idioma, que el foco no se pierde
//   y que el evento preferencias-cambiadas@1 sigue saliendo igual.
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import './main.js';
import { fijarIdioma, t, FRASES_EN } from './textos.js';

const PREF = 'ucjc:identidad:preferencias-cambiadas@1';
const CLAVE = 'ucjc-identidad:preferencias';

const montar = () => document.body.appendChild(document.createElement('ucjc-identidad'));
const q = (el, s) => el.shadowRoot.querySelector(s);
const entrar = (el) => q(el, '[data-a="demo"]').click();
const titulo = (el) => q(el, 'h2').textContent.trim();
const vivo = (el) => el.shadowRoot.getElementById('vivo').textContent;
const elegir = (el, campo, valor) => {
  const sel = q(el, `[data-pref="${campo}"]`);
  sel.value = valor;
  sel.dispatchEvent(new Event('change', { bubbles: true }));
};

beforeEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
  fijarIdioma('es');
});
afterEach(() => {
  fijarIdioma('es');
  vi.restoreAllMocks();
});

describe('idioma: la interfaz se traduce', () => {
  it('al elegir English el perfil cambia al momento', () => {
    const el = montar();
    entrar(el);
    expect(titulo(el)).toBe('Tu cuenta');
    elegir(el, 'idioma', 'en');
    expect(titulo(el)).toBe('Your account');
    expect(q(el, '.estado').textContent).toBe('Signed in');
    expect(q(el, '[data-a="out"]').textContent.trim()).toBe('Sign out');
    expect(q(el, '#titulo-prefs').textContent.trim()).toBe('Preferences');
    expect(q(el, 'label[for="pref-densidad"]').textContent.trim()).toBe('Density');
    expect([...q(el, '#pref-densidad').options].map((o) => o.textContent)).toEqual(['Comfortable', 'Compact']);
  });

  it('la tarjeta lleva el lang del idioma elegido', () => {
    const el = montar();
    entrar(el);
    expect(el.shadowRoot.getElementById('raiz').lang).toBe('es');
    elegir(el, 'idioma', 'en');
    expect(el.shadowRoot.getElementById('raiz').lang).toBe('en');
  });

  it('el foco vuelve al desplegable de idioma tras repintar', () => {
    const el = montar();
    entrar(el);
    elegir(el, 'idioma', 'en');
    expect(el.shadowRoot.activeElement?.id).toBe('pref-idioma');
  });

  it('el anuncio sale en el idioma nuevo y el evento sigue siendo el firmado', () => {
    const recibidos = [];
    const oir = (e) => recibidos.push(e.detail);
    window.addEventListener(PREF, oir);
    const el = montar();
    entrar(el);
    elegir(el, 'idioma', 'en');
    window.removeEventListener(PREF, oir);
    expect(vivo(el)).toBe('Language: English.');
    const ultimo = recibidos.at(-1);
    expect(Object.keys(ultimo).sort()).toEqual(['densidad', 'idioma', 'momento']);
    expect(ultimo.idioma).toBe('en');
  });

  it('volver a Español deja los textos como estaban', () => {
    const el = montar();
    entrar(el);
    elegir(el, 'idioma', 'en');
    elegir(el, 'idioma', 'es');
    expect(titulo(el)).toBe('Tu cuenta');
    expect(q(el, '[data-a="out"]').textContent.trim()).toBe('Cerrar sesión');
  });
});

describe('idioma: la preferencia se guarda y manda', () => {
  it('tras cerrar sesión, el login sale en inglés', () => {
    const el = montar();
    entrar(el);
    elegir(el, 'idioma', 'en');
    q(el, '[data-a="out"]').click();
    expect(titulo(el)).toBe('Sign in');
    expect(q(el, '[data-a="demo"]').textContent.trim()).toBe('Use the demo account');
    expect(vivo(el)).toBe('Signed out.');
  });

  it('tras recargar (F5) se recupera de localStorage y el login sale en inglés', () => {
    const el = montar();
    entrar(el);
    elegir(el, 'idioma', 'en');
    expect(JSON.parse(localStorage.getItem(CLAVE)).idioma).toBe('en');
    el.remove();
    fijarIdioma('es'); // como una página nueva: el módulo arranca en español
    const otra = montar();
    expect(titulo(otra)).toBe('Sign in');
  });

  it('los errores del formulario salen en inglés', () => {
    localStorage.setItem(CLAVE, JSON.stringify({ idioma: 'en', densidad: 'comoda' }));
    const el = montar();
    q(el, 'form').dispatchEvent(new Event('submit', { cancelable: true }));
    expect(q(el, '#error').textContent.trim()).toBe('Enter your email and your password to sign in.');
    expect(q(el, '#ayuda-email').textContent.trim()).toBe('Enter your email. Example: name@alumno.ucjc.edu');
  });

  it('el aviso de pago sin sesión sale en inglés con el importe en formato inglés', () => {
    localStorage.setItem(CLAVE, JSON.stringify({ idioma: 'en', densidad: 'comoda' }));
    const el = montar();
    window.dispatchEvent(new CustomEvent('ucjc:compra:checkout-iniciado@1', {
      detail: { totalLineas: 2, totalImporte: 1234.5, moneda: 'USD', momento: '2026-12-15T18:00:00+01:00' },
    }));
    expect(q(el, 'p[data-ctx]').textContent.trim()).toBe('To complete your order (2 items · 1,234.50 USD), sign in.');
    expect(vivo(el)).toBe('To complete your order, sign in.');
  });
});

describe('textos.js', () => {
  it('sin traducción devuelve el texto en español (nunca un hueco vacío)', () => {
    fijarIdioma('en');
    expect(t('Frase que no existe')).toBe('Frase que no existe');
  });

  it('cada traducción conserva los mismos huecos {…} que su original', () => {
    const huecos = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
    for (const [es, en] of Object.entries(FRASES_EN)) expect(huecos(en), es).toBe(huecos(es));
  });
});
