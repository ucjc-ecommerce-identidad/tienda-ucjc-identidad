// ROL: inspector del contrato preferencias-cambiadas@1 (Identidad es el emisor).
// Qué comprueba: el detail firmado (idioma, densidad, momento) al cargar y al cambiar, que lo elegido se guarda y se recupera,
//   que un valor guardado corrupto no rompe la pieza y que cambiar una preferencia no repinta ni emite la sesión.
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import './main.js';
import { normalizar, leerPreferencias } from './preferencias.js';

const SESION = 'ucjc:identidad:sesion-cambiada@1';
const PREF = 'ucjc:identidad:preferencias-cambiadas@1';
const CLAVE = 'ucjc-identidad:preferencias';

let recibidos;
const alRecibir = (e) => recibidos.push(e);
const montar = () => document.body.appendChild(document.createElement('ucjc-identidad'));
const entrar = (el) => el.shadowRoot.querySelector('[data-a="demo"]').click();
const elegir = (el, campo, valor) => {
  const sel = el.shadowRoot.querySelector(`[data-pref="${campo}"]`);
  sel.value = valor;
  sel.dispatchEvent(new Event('change', { bubbles: true }));
};
const deTipo = (tipo) => recibidos.filter((e) => e.type === tipo);

beforeEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
  recibidos = [];
  window.addEventListener(PREF, alRecibir);
  window.addEventListener(SESION, alRecibir);
});
afterEach(() => {
  window.removeEventListener(PREF, alRecibir);
  window.removeEventListener(SESION, alRecibir);
  vi.restoreAllMocks();
});

describe('preferencias-cambiadas@1: al cargar', () => {
  it('manda idioma, densidad y momento (ISO 8601), y nada más', () => {
    montar();
    const [e] = deTipo(PREF);
    expect(Object.keys(e.detail).sort()).toEqual(['densidad', 'idioma', 'momento']);
    expect(e.detail.idioma).toBe('es');
    expect(e.detail.densidad).toBe('comoda');
    expect(new Date(e.detail.momento).toISOString()).toBe(e.detail.momento);
  });

  it('sale después de sesion-cambiada@1 y una sola vez', () => {
    montar();
    expect(recibidos.map((e) => e.type)).toEqual([SESION, PREF]);
  });

  it('manda lo guardado, también sin sesión', () => {
    localStorage.setItem(CLAVE, JSON.stringify({ idioma: 'en', densidad: 'compacta' }));
    montar();
    expect(deTipo(PREF)[0].detail).toMatchObject({ idioma: 'en', densidad: 'compacta' });
  });

  it('un valor guardado corrupto o no permitido vuelve a los de por defecto', () => {
    localStorage.setItem(CLAVE, '{no es json');
    expect(leerPreferencias()).toEqual({ idioma: 'es', densidad: 'comoda' });
    localStorage.setItem(CLAVE, JSON.stringify({ idioma: 'klingon', densidad: 'enorme' }));
    montar();
    expect(deTipo(PREF)[0].detail).toMatchObject({ idioma: 'es', densidad: 'comoda' });
  });

  it('si localStorage está bloqueado, la pieza carga igual con los de por defecto', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('bloqueado'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('bloqueado'); });
    const el = montar();
    entrar(el);
    expect(() => elegir(el, 'idioma', 'en')).not.toThrow();
    expect(deTipo(PREF).map((e) => e.detail.idioma)).toEqual(['es', 'en']);
  });
});

describe('preferencias-cambiadas@1: al cambiarlas en el perfil', () => {
  it('el perfil ofrece idioma y densidad con su etiqueta', () => {
    const el = montar();
    entrar(el);
    for (const campo of ['idioma', 'densidad']) {
      const sel = el.shadowRoot.querySelector(`[data-pref="${campo}"]`);
      expect(sel).not.toBeNull();
      expect(el.shadowRoot.querySelector(`label[for="${sel.id}"]`)).not.toBeNull();
    }
  });

  it('cambiar el idioma emite el evento con el idioma nuevo y la misma densidad', () => {
    const el = montar();
    entrar(el);
    elegir(el, 'idioma', 'en');
    const ultimo = deTipo(PREF).at(-1);
    expect(ultimo.detail).toMatchObject({ idioma: 'en', densidad: 'comoda' });
    expect(typeof ultimo.detail.momento).toBe('string');
  });

  it('cambiar la densidad emite el evento y la aplica a la propia pieza', () => {
    const el = montar();
    entrar(el);
    elegir(el, 'densidad', 'compacta');
    expect(deTipo(PREF).at(-1).detail).toMatchObject({ idioma: 'es', densidad: 'compacta' });
    expect(el.dataset.densidad).toBe('compacta');
    elegir(el, 'densidad', 'comoda');
    expect(el.dataset.densidad).toBe('comoda');
  });

  it('se anuncia en la región viva y no repinta (el desplegable sigue siendo el mismo)', () => {
    const el = montar();
    entrar(el);
    const antes = el.shadowRoot.querySelector('[data-pref="densidad"]');
    elegir(el, 'densidad', 'compacta');
    expect(el.shadowRoot.querySelector('[data-pref="densidad"]')).toBe(antes);
    expect(el.shadowRoot.getElementById('vivo').textContent).toBe('Densidad: Compacta.');
  });

  it('elegir lo que ya estaba no emite', () => {
    const el = montar();
    entrar(el);
    const antes = deTipo(PREF).length;
    elegir(el, 'idioma', 'es');
    expect(deTipo(PREF).length).toBe(antes);
  });

  it('no emite sesion-cambiada@1 al cambiar preferencias', () => {
    const el = montar();
    entrar(el);
    const antes = deTipo(SESION).length;
    elegir(el, 'idioma', 'en');
    expect(deTipo(SESION).length).toBe(antes);
  });

  it('lo elegido se guarda: otra pieza nueva lo manda al cargar y lo muestra en el perfil', () => {
    const el = montar();
    entrar(el);
    elegir(el, 'idioma', 'en');
    elegir(el, 'densidad', 'compacta');
    el.remove();
    recibidos = [];
    const otra = montar();
    expect(deTipo(PREF)[0].detail).toMatchObject({ idioma: 'en', densidad: 'compacta' });
    entrar(otra);
    expect(otra.shadowRoot.querySelector('[data-pref="idioma"]').value).toBe('en');
    expect(otra.shadowRoot.querySelector('[data-pref="densidad"]').value).toBe('compacta');
  });

  it('al cerrar y volver a entrar el perfil sigue con lo elegido', () => {
    const el = montar();
    entrar(el);
    elegir(el, 'idioma', 'en');
    el.shadowRoot.querySelector('[data-a="out"]').click();
    entrar(el);
    expect(el.shadowRoot.querySelector('[data-pref="idioma"]').value).toBe('en');
  });
});

describe('normalizar', () => {
  it('acepta lo permitido y sustituye lo demás', () => {
    expect(normalizar({ idioma: 'en', densidad: 'compacta' })).toEqual({ idioma: 'en', densidad: 'compacta' });
    expect(normalizar({ idioma: 'fr' })).toEqual({ idioma: 'es', densidad: 'comoda' });
    expect(normalizar(null)).toEqual({ idioma: 'es', densidad: 'comoda' });
    expect(normalizar({ idioma: '__proto__', densidad: 'constructor' })).toEqual({ idioma: 'es', densidad: 'comoda' });
  });
});
