// ROL: DOM vivo + coordinador de la pieza <ucjc-identidad>.
// Qué hace: guarda el estado (sesión, vista, errores, lo escrito), pinta la vista que toca en el Shadow DOM,
//   conecta los eventos de entrada (clic, envío) y llama al resto de roles en orden:
//   lector -> validador -> cuentas -> pintar -> foco -> anuncio -> evento hacia fuera.
//   Vistas: entrar, crear cuenta, selector de cuenta de un proveedor simulado (y «usar otra cuenta»),
//   recuperar contraseña (email -> aviso -> enlace demo -> contraseña nueva) y sesión activa.
//   Al cambiar de vista marca la dirección de la transición (data-anim): «adelante», «atras», «sesion» o «inicio».
// Qué no hace: no valida (validador.js), no escribe HTML de vistas (vistas.js), no decide ARIA (accesibilidad.js),
//   no mueve el foco por su cuenta (foco.js) y no construye el detail del evento (eventos.js).
// Escucha carrito-cambiado@1 y @2, checkout-iniciado@1, lista-pedidos-cambiada@1 y @2, y seleccion-cambiada@1 (entrantes.js) y los quita al desmontarse.
// Qué toca: solo su Shadow DOM, el atributo data-densidad de su propio elemento y, a través de eventos.js, los eventos
//   sesion-cambiada@1 y preferencias-cambiadas@1 en window. Las preferencias se guardan con preferencias.js y el historial
//   de «últimos vistos» de cada cuenta con vistos.js. Los textos salen en el idioma elegido (textos.js).

import { css } from './estilos.js';
import {
  textoContexto, resumenPago, avisoContexto, filasContexto, vistaLogin, vistaRegistro, vistaSesion, vistaSelector, vistaOtraCuenta, vistaOlvide, vistaEnlace, vistaClaveNueva,
} from './vistas.js';
import { proveedor } from './proveedores.js';
import { leer } from './lector.js';
import { validarLogin, validarRegistro, validarEmail, validarClaveNueva } from './validador.js';
import { buscar, existe, registrar, cuentasDemo, entrarOCrear, cambiarPassword, DEMO } from './cuentas.js';
import { anunciar } from './accesibilidad.js';
import { enfocarCampo, enfocarTitulo, enfocarSelector } from './foco.js';
import { emitirSesion, emitirPreferencias } from './eventos.js';
import {
  EVT_CARRITO, EVT_CHECKOUT, EVT_PEDIDOS, EVT_SELECCION, EVT_CARRITO_2, EVT_PEDIDOS_2,
  carritoValido, checkoutValido, pedidosValido, seleccionValida, carrito2Valido, pedidos2Valido,
} from './entrantes.js';
import { leerPreferencias, guardarPreferencias, normalizar, IDIOMAS, DENSIDADES } from './preferencias.js';
import { t, fijarIdioma } from './textos.js';
import { leerVistos, anotarVisto } from './vistos.js';

class UcjcIdentidad extends HTMLElement {
  #usuario = null;
  #vista = 'login';
  #resumen = ''; // texto del aviso de arriba (role="alert")
  #errores = {}; // { campo: mensaje|null } de los campos que fallaron en el último envío
  #valores = { email: '', nombre: '' }; // lo escrito que se conserva (la contraseña nunca)
  #origen = 'login'; // vista desde la que se abrió el selector de proveedor (a ella se vuelve al cancelar)
  #prov = ''; // id del proveedor elegido
  #recEmail = ''; // email de la recuperación de contraseña en curso
  #exito = ''; // aviso de «contraseña cambiada» para la próxima vez que se pinte el login (se muestra una vez)
  #desde = null; // hora de inicio de la sesión (solo para mostrarla; no sale en el evento)
  #prefs = leerPreferencias(); // idioma y densidad elegidos (guardados en el navegador)
  #carrito = { totalLineas: 0 }; // último carrito-cambiado@1 recibido (solo el total)
  #pago = null; // último checkout-iniciado@1 recibido ({ totalLineas, totalImporte, moneda }); null si no hay pago en curso
  #pedidos = null; // último lista-pedidos-cambiada@1 recibido ({ usuarioId, totalPedidos }); solo se muestra si es de quien tiene la sesión
  #revisiones = new Map(); // lista-pedidos-cambiada@2: última `revision` vista por serie (un usuarioId, o la serie aparte del logout)
  #visto = null; // producto abierto SIN sesión ({ productoId, nombre }); al entrar pasa al historial de esa cuenta (vistos.js)
  #quitar = []; // funciones que dejan de escuchar (se llaman al desmontar la pieza)

  connectedCallback() {
    // Contrato presentacion-campus@1: el shell deja window.ucjcCampus. Si no está (demo, tests), la pieza sigue con los valores de reserva.
    if (window.ucjcCampus?.version !== '1') console.warn('[identidad] sin campus: uso los valores de reserva y window.dispatchEvent');
    // El shell puede quitar y volver a poner el elemento: el shadow root solo se crea una vez.
    if (!this.shadowRoot) {
      this.attachShadow({ mode: 'open' });
      // La región viva vive fuera de #raiz: no se repinta y por eso sus avisos sí se anuncian.
      this.shadowRoot.innerHTML = `<style>${css}</style><div class="sr" id="vivo" role="status"></div>
        <div class="escena"><div class="contenedor"><div id="raiz"></div></div></div>`;
      // Esc cancela el selector de proveedor y la recuperación de contraseña, y devuelve el foco al control de origen.
      this.shadowRoot.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !['selector', 'otra', 'olvide', 'enlace', 'nueva'].includes(this.#vista)) return;
        e.stopPropagation();
        this.#cancelar();
      });
    }
    this.dataset.densidad = this.#prefs.densidad;
    fijarIdioma(this.#prefs.idioma); // la preferencia guardada manda también en el login (sin sesión)
    // Se escucha antes de pintar y de emitir: así no se pierde ningún evento de arranque de las otras piezas.
    this.#escuchar();
    this.#pintar(null, 'inicio');
    emitirSesion(this.#usuario);
    emitirPreferencias(this.#prefs); // para quien llegue tarde: siempre el estado actual
  }

  disconnectedCallback() {
    this.#quitar.forEach((quitar) => quitar());
    this.#quitar = [];
  }

  // Oyentes en window (presentacion-campus@1: lo que se escucha, se deja de escuchar al desmontar).
  #escuchar() {
    const poner = typeof window.ucjcCampus?.escuchar === 'function'
      ? window.ucjcCampus.escuchar
      : (nombre, fn) => {
          window.addEventListener(nombre, fn);
          return () => window.removeEventListener(nombre, fn);
        };
    this.#quitar.forEach((quitar) => quitar());
    this.#quitar = [
      poner(EVT_CARRITO, (e) => this.#alCarrito(e.detail)),
      poner(EVT_CHECKOUT, (e) => this.#alCheckout(e.detail)),
      poner(EVT_PEDIDOS, (e) => this.#alPedidos(e.detail)),
      poner(EVT_SELECCION, (e) => this.#alSeleccion(e.detail)),
      poner(EVT_CARRITO_2, (e) => this.#aplicarCarrito(carrito2Valido(e.detail))),
      poner(EVT_PEDIDOS_2, (e) => this.#alPedidos2(e.detail)),
    ];
  }

  // carrito-cambiado@1: sin sesión avisa en el login; con sesión pone una fila en el perfil.
  #alCarrito(detail) {
    this.#aplicarCarrito(carritoValido(detail));
  }

  // Lo comparten el @1 y el @2 (mismo efecto visible; el @2 solo añade `moneda`). `carrito` es null si venía mal formado.
  #aplicarCarrito(carrito) {
    if (!carrito) return;
    this.#carrito = carrito;
    if (carrito.totalLineas === 0) this.#pago = null; // carrito vacío (p. ej. tras confirmar): ya no hay pago en curso
    this.#refrescarContexto();
  }

  // checkout-iniciado@1: sin sesión abre el inicio de sesión; con sesión muestra el pago en curso.
  #alCheckout(detail) {
    const pago = checkoutValido(detail);
    if (!pago) return;
    this.#pago = pago;
    if (this.#usuario) {
      this.#refrescarContexto();
      return anunciar(this.shadowRoot, t('Pago en curso: {resumen}.', { resumen: resumenPago(pago) }));
    }
    this.#abrirLogin();
  }

  // Sin sesión y con un pago pedido: abre la pantalla de inicio de sesión, la trae a la vista y deja el cursor en el email.
  // Es la persona quien ha pulsado «pagar» en Compra: llevarla al login es la respuesta a su acción, no robarle el foco.
  #abrirLogin() {
    if (this.#vista !== 'login') {
      this.#recordar();
      this.#ir('login', null);
    } else this.#refrescarContexto();
    if (typeof this.scrollIntoView === 'function') this.scrollIntoView({ behavior: 'smooth', block: 'center' });
    enfocarCampo(this.shadowRoot, 'email');
    anunciar(this.shadowRoot, t('Para completar tu pedido, inicia sesión.'));
  }

  // lista-pedidos-cambiada@1: «N pedidos» en el perfil, solo si la lista es de la persona que tiene la sesión.
  #alPedidos(detail) {
    this.#aplicarPedidos(pedidosValido(detail));
  }

  // lista-pedidos-cambiada@2: igual que el @1, pero una `revision` menor o igual que la última vista de esa serie es un eco
  // viejo y se ignora (regla 5 del contrato). La serie del logout (usuarioId null) cuenta aparte de la de cada usuario.
  #alPedidos2(detail) {
    const pedidos = pedidos2Valido(detail);
    if (!pedidos) return;
    const serie = pedidos.usuarioId === null ? '' : `u:${pedidos.usuarioId}`;
    if (pedidos.revision <= (this.#revisiones.get(serie) ?? 0)) return;
    this.#revisiones.set(serie, pedidos.revision);
    this.#aplicarPedidos(pedidos);
  }

  #aplicarPedidos(pedidos) {
    if (!pedidos) return;
    this.#pedidos = { usuarioId: pedidos.usuarioId, totalPedidos: pedidos.totalPedidos };
    this.#refrescarContexto();
  }

  // seleccion-cambiada@1: guarda el producto como «último visto». Con la ficha cerrada (productoId null) no borra nada.
  // Con sesión va al historial de esa cuenta (sobrevive a cerrar sesión y a F5); sin sesión se recuerda hasta que alguien entre.
  #alSeleccion(detail) {
    const seleccion = seleccionValida(detail);
    if (!seleccion || seleccion.productoId === null) return;
    if (this.#usuario) anotarVisto(this.#usuario.id, seleccion);
    else this.#visto = seleccion;
    this.#refrescarContexto();
  }

  #contexto() {
    const pedidos = this.#pedidos;
    const suyos = pedidos && this.#usuario && pedidos.usuarioId === this.#usuario.id && pedidos.totalPedidos > 0 ? pedidos : null;
    const vistos = this.#usuario ? leerVistos(this.#usuario.id) : [];
    const visto = this.#usuario ? (vistos[0] ?? null) : this.#visto;
    return { carrito: this.#carrito, pago: this.#pago, pedidos: suyos, visto, antes: vistos.slice(1) };
  }

  // Pone al día el aviso del login o las filas del perfil SIN repintar la tarjeta: no se pierde lo escrito ni el foco.
  #refrescarContexto() {
    const raiz = this.shadowRoot?.getElementById('raiz');
    if (!raiz) return;
    if (this.#usuario) {
      const datos = raiz.querySelector('dl.datos');
      if (!datos) return;
      datos.querySelectorAll('[data-ctx]').forEach((fila) => fila.remove());
      datos.insertAdjacentHTML('beforeend', filasContexto(this.#contexto()));
    } else if (this.#vista === 'login') {
      const t = textoContexto(this.#contexto());
      const actual = raiz.querySelector('p[data-ctx]');
      if (!t) actual?.remove();
      else if (actual) actual.querySelector('span').textContent = t;
      else raiz.querySelector('.estado')?.insertAdjacentHTML('afterend', avisoContexto(t));
    }
  }

  // Profundidad de cada vista: ir a una más profunda desliza «adelante»; volver, «atras».
  static #NIVEL = { login: 0, registro: 1, selector: 1, olvide: 1, otra: 2, enlace: 2, nueva: 3 };
  #direccion(desde, hacia) {
    const n = UcjcIdentidad.#NIVEL;
    return n[hacia] >= n[desde] ? 'adelante' : 'atras';
  }

  // `foco`: 'titulo' (vista nueva), 'error' (primer campo inválido), { sel } (un control concreto, al cancelar)
  // o null (al cargar no se roba el foco).
  // `anim`: transición de entrada ('' = ninguna, p. ej. al repintar por un error).
  #pintar(foco = null, anim = '') {
    const raiz = this.shadowRoot.getElementById('raiz');
    raiz.dataset.anim = anim;
    raiz.lang = this.#prefs.idioma; // el lector de pantalla pronuncia la tarjeta en su idioma (WCAG 3.1.2)
    // Antes de repintar: alto de la tarjeta y qué bloques hay, para que la nueva se adapte sin saltos.
    const vieja = raiz.querySelector('.tarjeta');
    const altoAntes = vieja ? vieja.getBoundingClientRect().height : 0;
    const antes = new Set(vieja ? [...vieja.children].map((n) => (n.classList.remove('igual'), n.outerHTML)) : []);
    const estado = { valores: this.#valores, errores: this.#errores, resumen: this.#resumen };
    const exito = this.#exito;
    this.#exito = '';

    if (this.#usuario) raiz.innerHTML = vistaSesion(this.#usuario, this.#desde ?? new Date(), this.#prefs, this.#contexto());
    else {
      const p = proveedor(this.#prov);
      const vistas = {
        login: () => vistaLogin({ ...estado, exito, contexto: textoContexto(this.#contexto()) }),
        registro: () => vistaRegistro(estado),
        selector: () => vistaSelector({ proveedor: p, cuentas: cuentasDemo() }),
        otra: () => vistaOtraCuenta({ ...estado, proveedor: p }),
        olvide: () => vistaOlvide(estado),
        enlace: () => vistaEnlace({ email: this.#recEmail }),
        nueva: () => vistaClaveNueva(estado),
      };
      raiz.innerHTML = vistas[this.#vista]();
    }

    this.#conectar(raiz);
    this.#adaptar(raiz.querySelector('.tarjeta'), { antes, altoAntes, anim });

    if (foco === 'titulo') enfocarTitulo(this.shadowRoot);
    else if (foco === 'error') {
      const primero = Object.keys(this.#errores)[0];
      if (primero) enfocarCampo(this.shadowRoot, primero);
    } else if (foco?.sel) enfocarSelector(this.shadowRoot, foco.sel);
  }

  // La tarjeta se adapta en vez de cambiar de golpe:
  //   - los bloques que no cambian (p. ej. el logo) se marcan .igual y no se animan. Si el logo solo cambia el
  //     candado, también se queda quieto y solo se anima el arco (data-candado = «abre» o «cierra»);
  //   - el alto pasa suavemente del anterior al nuevo (Web Animations);
  //   - el contenido cambia directamente (sin fundido); al entrar en la cuenta el perfil sube (CSS).
  // Con «reducir movimiento» solo se marca lo que no cambia; nada se mueve.
  #adaptar(tarjeta, { antes, altoAntes, anim }) {
    if (!tarjeta) return;
    const sinCandado = (h) => h.replace(/ abierto/g, '');
    const antesSinCandado = new Set([...antes].map(sinCandado));
    for (const n of tarjeta.children) {
      if (antes.has(n.outerHTML)) n.classList.add('igual');
      else if (n.classList.contains('logo') && antesSinCandado.has(sinCandado(n.outerHTML))) {
        n.classList.add('igual');
        tarjeta.dataset.candado = n.querySelector('.abierto') ? 'abre' : 'cierra';
      }
    }
    const quieto = !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (quieto || !altoAntes || anim === 'inicio' || typeof tarjeta.animate !== 'function') return;

    const altoDespues = tarjeta.getBoundingClientRect().height;
    if (Math.abs(altoDespues - altoAntes) >= 2) {
      tarjeta.style.overflow = 'hidden';
      const a = tarjeta.animate([{ height: `${altoAntes}px` }, { height: `${altoDespues}px` }], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' });
      a.onfinish = a.oncancel = () => (tarjeta.style.overflow = '');
    }
  }

  // Gestor de eventos de entrada: cada vista conecta solo los controles que tiene.
  #conectar(raiz) {
    const en = (a, fn) => raiz.querySelectorAll(`[data-a="${a}"]`).forEach((el) => (el.onclick = () => fn(el)));
    const form = raiz.querySelector('form');
    // El envío del formulario cubre el botón y la tecla Enter en cualquier campo.
    const envio = {
      login: () => this.#entrar(),
      registro: () => this.#alta(),
      otra: () => this.#continuarOtra(),
      olvide: () => this.#enviarEnlace(),
      nueva: () => this.#guardarClave(),
    }[this.#vista];
    if (form && envio) {
      form.onsubmit = (e) => {
        e.preventDefault();
        envio();
      };
    }
    // Preferencias: no repinta (el foco se queda en el desplegable); guarda, aplica, anuncia y emite.
    raiz.querySelectorAll('[data-pref]').forEach((sel) => (sel.onchange = () => this.#cambiarPreferencia(sel.dataset.pref, sel.value)));
    en('demo', () => this.#abrirSesion(buscar(DEMO.email, DEMO.password)));
    en('ir-registro', () => this.#irA('registro'));
    en('ir-login', () => this.#irA('login'));
    en('out', () => this.#cerrarSesion());
    en('ver', (b) => this.#alternarClave(raiz, b));
    en('prov', (b) => this.#abrirProveedor(b.dataset.p));
    en('cuenta', (b) => this.#conProveedor(b.dataset.email));
    en('otra', () => this.#ir('otra', 'titulo'));
    en('olvide', () => this.#abrirOlvide());
    en('abrir-enlace', () => this.#ir('nueva', 'titulo'));
    en('cancelar', () => this.#cancelar());
    en('volver-cuentas', () => this.#cancelar());
  }

  // Cambio de vista simple: limpia los errores y pinta con la transición que toca.
  #ir(vista, foco) {
    const anim = this.#direccion(this.#vista, vista);
    this.#vista = vista;
    this.#limpiarErrores();
    this.#pintar(foco, anim);
  }

  // Guarda lo escrito en la vista actual para no pedirlo de nuevo en la siguiente (WCAG 3.3.7).
  #recordar() {
    const r = this.shadowRoot;
    if (this.#vista === 'login') this.#valores.email = leer(r, ['email']).email.trim();
    else if (this.#vista === 'registro') {
      const d = leer(r, ['reg-email', 'reg-nombre']);
      this.#valores = { email: d['reg-email'].trim(), nombre: d['reg-nombre'].trim() };
    } else if (this.#vista === 'olvide') this.#valores.email = leer(r, ['rec-email'])['rec-email'].trim();
  }

  // Esc o «Cancelar»: vuelve a la vista de origen y deja el foco en el control que la abrió.
  #cancelar() {
    if (this.#vista === 'selector') {
      this.#vista = this.#origen;
      this.#limpiarErrores();
      this.#pintar({ sel: `[data-a="prov"][data-p="${this.#prov}"]` }, 'atras');
    } else if (this.#vista === 'otra') {
      this.#ir('selector', { sel: '[data-a="otra"]' });
    } else {
      this.#recordar();
      this.#ir('login', { sel: '[data-a="olvide"]' });
    }
  }

  // Mostrar/ocultar contraseña sin repintar: se conserva lo escrito y el foco queda en el botón.
  #alternarClave(raiz, boton) {
    const campo = raiz.querySelector(`[data-f="${boton.dataset.para}"]`);
    const visible = campo.type === 'password';
    campo.type = visible ? 'text' : 'password';
    boton.setAttribute('aria-pressed', String(visible));
  }

  #fallar(errores, resumen) {
    this.#errores = Object.fromEntries(errores.map((e) => [e.campo, e.mensaje]));
    this.#resumen = resumen;
    this.#pintar('error');
  }

  #limpiarErrores() {
    this.#errores = {};
    this.#resumen = '';
  }

  #entrar() {
    const raiz = this.shadowRoot;
    const datos = leer(raiz, ['email', 'password']);
    this.#valores.email = datos.email.trim();

    const v = validarLogin(datos);
    if (!v.ok) return this.#fallar(v.errores, v.resumen);

    const cuenta = buscar(datos.email, datos.password);
    if (!cuenta) {
      // Error de la cuenta, no de un campo: lo describe el resumen y el foco vuelve a la contraseña.
      return this.#fallar(
        [{ campo: 'password', mensaje: null }],
        t('Email o contraseña incorrectos. Revisa los dos campos o entra con la cuenta demo.')
      );
    }
    this.#abrirSesion(cuenta);
  }

  #alta() {
    const datos = leer(this.shadowRoot, ['reg-email', 'reg-nombre', 'reg-password']);
    this.#valores = { email: datos['reg-email'].trim(), nombre: datos['reg-nombre'].trim() };

    const v = validarRegistro({ email: datos['reg-email'], nombre: datos['reg-nombre'], password: datos['reg-password'] });
    if (!v.ok) return this.#fallar(v.errores, v.resumen);

    if (existe(datos['reg-email'])) {
      return this.#fallar(
        [{ campo: 'reg-email', mensaje: t('Usa otro email o vuelve a iniciar sesión con este.') }],
        t('Ese email ya está registrado. Inicia sesión o usa otro email.')
      );
    }
    const cuenta = registrar({ email: datos['reg-email'], nombre: datos['reg-nombre'], password: datos['reg-password'] });
    this.#abrirSesion(cuenta, t('Cuenta creada. '));
  }

  // `via`: « con Google» cuando se entra con un proveedor simulado (solo cambia el texto del anuncio).
  #abrirSesion(cuenta, prefijo = '', via = '') {
    this.#usuario = cuenta;
    this.#desde = new Date();
    if (this.#visto) anotarVisto(cuenta.id, this.#visto); // lo visto antes de entrar pasa a su historial
    this.#visto = null;
    this.#valores = { email: '', nombre: '' };
    this.#limpiarErrores();
    this.#pintar('titulo', 'sesion');
    anunciar(this.shadowRoot, t('{prefijo}Sesión iniciada{via} como {nombre}.', { prefijo, via, nombre: cuenta.nombre }));
    emitirSesion(this.#usuario);
  }

  #cerrarSesion() {
    this.#usuario = null;
    this.#desde = null;
    this.#pago = null; // el pago y los pedidos eran de la persona que sale; sus vistos siguen guardados en su cuenta
    this.#pedidos = null;
    this.#visto = null;
    this.#vista = 'login';
    this.#limpiarErrores();
    this.#pintar('titulo', 'atras');
    anunciar(this.shadowRoot, t('Sesión cerrada.'));
    emitirSesion(null);
  }

  #cambiarPreferencia(campo, valor) {
    const nuevas = normalizar({ ...this.#prefs, [campo]: valor });
    if (nuevas.idioma === this.#prefs.idioma && nuevas.densidad === this.#prefs.densidad) return;
    this.#prefs = nuevas;
    guardarPreferencias(nuevas);
    this.dataset.densidad = nuevas.densidad;
    if (campo === 'idioma') {
      // El idioma cambia los textos de la tarjeta: se repinta y el foco vuelve al mismo desplegable.
      fijarIdioma(nuevas.idioma);
      this.#pintar({ sel: '#pref-idioma' }, '');
    }
    anunciar(this.shadowRoot, campo === 'idioma'
      ? t('Idioma: {v}.', { v: IDIOMAS[nuevas.idioma] })
      : t('Densidad: {v}.', { v: t(DENSIDADES[nuevas.densidad]) }));
    emitirPreferencias(nuevas);
  }

  // Entre «entrar» y «crear cuenta» el email ya escrito pasa de una vista a la otra (WCAG 3.3.7).
  #irA(vista) {
    this.#recordar();
    this.#ir(vista, 'titulo');
  }

  // --- Proveedores simulados (Google, Microsoft, GitHub): no hay red ni OAuth ---

  #abrirProveedor(id) {
    this.#recordar();
    this.#origen = this.#vista;
    this.#prov = id;
    this.#ir('selector', 'titulo');
  }

  // Cuenta elegida: si el email ya existe se reutiliza su id; si no, se crea la cuenta simulada.
  #conProveedor(email) {
    const { cuenta, nueva } = entrarOCrear(email);
    this.#abrirSesion(cuenta, nueva ? t('Cuenta creada. ') : '', t(' con {p}', { p: proveedor(this.#prov).nombre }));
  }

  #continuarOtra() {
    const datos = leer(this.shadowRoot, ['prov-email']);
    this.#valores.email = datos['prov-email'].trim();
    const v = validarEmail({ email: datos['prov-email'] }, 'prov-email');
    if (!v.ok) return this.#fallar(v.errores, v.resumen);
    this.#conProveedor(datos['prov-email']);
  }

  // --- Recuperar contraseña (simulada): ningún paso emite sesion-cambiada@1 ---

  #abrirOlvide() {
    this.#recordar();
    this.#ir('olvide', 'titulo');
  }

  #enviarEnlace() {
    const datos = leer(this.shadowRoot, ['rec-email']);
    this.#valores.email = datos['rec-email'].trim();
    const v = validarEmail({ email: datos['rec-email'] }, 'rec-email');
    if (!v.ok) return this.#fallar(v.errores, v.resumen);
    this.#recEmail = this.#valores.email;
    this.#ir('enlace', 'titulo'); // mismo aviso exista o no el email
  }

  #guardarClave() {
    const datos = leer(this.shadowRoot, ['nueva-password']);
    const v = validarClaveNueva({ password: datos['nueva-password'] });
    if (!v.ok) return this.#fallar(v.errores, v.resumen);
    cambiarPassword(this.#recEmail, datos['nueva-password']); // si el email no existe no pasa nada, y no se dice
    const texto = t('Contraseña cambiada. Inicia sesión con la nueva.');
    this.#valores.email = this.#recEmail;
    this.#exito = texto;
    this.#ir('login', 'titulo');
    anunciar(this.shadowRoot, texto);
  }
}

if (!customElements.get('ucjc-identidad')) {
  customElements.define('ucjc-identidad', UcjcIdentidad);
}
