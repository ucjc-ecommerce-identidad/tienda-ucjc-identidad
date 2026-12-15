// src/estilos.js
var e = (e) => `ayuda-${e}`;
function t(t, n) {
	return t in n ? ` aria-invalid="true" aria-describedby="${n[t] ? e(t) : "error"}"` : "";
}
function n(e, t) {
	let n = e.getElementById("vivo");
	n && (n.textContent = t);
}
// src/proveedores.js
var r = (e) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${e}</svg>`, i = [
	{
		id: "google",
		nombre: "Google",
		logo: r("<path fill=\"currentColor\" d=\"M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81z\"/><path fill=\"currentColor\" d=\"M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.28v3.09A12 12 0 0 0 12 24z\"/><path fill=\"currentColor\" d=\"M5.29 14.3a7.2 7.2 0 0 1 0-4.6V6.61H1.28a12 12 0 0 0 0 10.78l4.01-3.09z\"/><path fill=\"currentColor\" d=\"M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.09C6.23 6.86 8.88 4.75 12 4.75z\"/>")
	},
	{
		id: "microsoft",
		nombre: "Microsoft",
		logo: r("<path fill=\"currentColor\" d=\"M2 2h9.5v9.5H2z\"/><path fill=\"currentColor\" d=\"M12.5 2H22v9.5h-9.5z\"/><path fill=\"currentColor\" d=\"M2 12.5h9.5V22H2z\"/><path fill=\"currentColor\" d=\"M12.5 12.5H22V22h-9.5z\"/>")
	},
	{
		id: "github",
		nombre: "GitHub",
		logo: r("<path fill=\"currentColor\" d=\"M12 .3a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3z\"/>")
	}
], a = (e) => i.find((t) => t.id === e) ?? null, o = "ucjc-identidad:preferencias", s = {
	es: "Español",
	en: "English"
}, c = {
	comoda: "Cómoda",
	compacta: "Compacta"
}, l = Object.freeze({
	idioma: "es",
	densidad: "comoda"
});
function u(e) {
	return {
		idioma: Object.hasOwn(s, e?.idioma) ? e.idioma : l.idioma,
		densidad: Object.hasOwn(c, e?.densidad) ? e.densidad : l.densidad
	};
}
function ee() {
	try {
		return u(JSON.parse(localStorage.getItem(o)));
	} catch {
		return { ...l };
	}
}
function te(e) {
	try {
		localStorage.setItem(o, JSON.stringify(u(e)));
	} catch {}
}
// src/textos.js
var d = "es", f = (e) => {
	d = e === "en" ? "en" : "es";
}, p = () => d === "en" ? "en-GB" : "es-ES", ne = {
	"Inicia sesión": "Sign in",
	"Sin sesión": "Not signed in",
	"Sesión activa": "Signed in",
	"Tu cuenta": "Your account",
	"Crear cuenta": "Create account",
	Email: "Email",
	Contraseña: "Password",
	Nombre: "Name",
	"Email de tu cuenta": "Your account email",
	"Contraseña nueva": "New password",
	"Nombre y apellido": "First and last name",
	"tu@alumno.ucjc.edu": "you@alumno.ucjc.edu",
	"tu@correo.com": "you@mail.com",
	"Mostrar contraseña": "Show password",
	"¿Olvidaste tu contraseña?": "Forgot your password?",
	"Iniciar sesión": "Sign in",
	"Entrar con la cuenta demo": "Use the demo account",
	"o continúa con": "or continue with",
	"o regístrate con": "or sign up with",
	"¿No tienes cuenta?": "Don't have an account?",
	"¿Ya tienes cuenta?": "Already have an account?",
	"Volver a iniciar sesión": "Back to sign in",
	Registrarme: "Sign up",
	Cancelar: "Cancel",
	Continuar: "Continue",
	"Usar otra cuenta": "Use another account",
	"Volver a elegir cuenta": "Back to account list",
	"Elige una cuenta de {p}": "Choose a {p} account",
	"Usar otra cuenta de {p}": "Use another {p} account",
	"Esto es una <strong>simulación</strong> y no se conecta con {p}.": "This is a <strong>simulation</strong> and does not connect to {p}.",
	"Recupera tu contraseña": "Reset your password",
	"Esto es una <strong>simulación</strong> y no se envía ningún correo.": "This is a <strong>simulation</strong> and no email is sent.",
	"Enviar enlace": "Send link",
	"Revisa tu correo": "Check your email",
	"Esto es una <strong>simulación</strong> y no se ha enviado ningún correo.": "This is a <strong>simulation</strong> and no email has been sent.",
	"Si <strong>{email}</strong> está registrado, recibirá un enlace para elegir una contraseña nueva.": "If <strong>{email}</strong> is registered, it will receive a link to choose a new password.",
	"Abrir el enlace del correo (demo)": "Open the email link (demo)",
	"Elige una contraseña nueva": "Choose a new password",
	"Guardar contraseña": "Save password",
	"ID de usuario": "User ID",
	"Inicio de sesión": "Signed in at",
	Preferencias: "Preferences",
	Idioma: "Language",
	Densidad: "Density",
	Cómoda: "Comfortable",
	Compacta: "Compact",
	"Cerrar sesión": "Sign out",
	Pedidos: "Orders",
	"Último visto": "Last viewed",
	"Vistos antes": "Viewed before",
	Carrito: "Cart",
	"Pago en curso": "Checkout in progress",
	"{n} unidad": "{n} item",
	"{n} unidades": "{n} items",
	"{n} pedido": "{n} order",
	"{n} pedidos": "{n} orders",
	"{n} uds · {importe}": "{n} items · {importe}",
	"Para completar tu pedido ({uds} · {importe}) inicia sesión.": "To complete your order ({uds} · {importe}), sign in.",
	"Tienes {uds} en el carrito: inicia sesión para comprar.": "You have {uds} in your cart: sign in to buy.",
	"Pago en curso: {resumen}.": "Checkout in progress: {resumen}.",
	"Para completar tu pedido, inicia sesión.": "To complete your order, sign in.",
	"{prefijo}Sesión iniciada{via} como {nombre}.": "{prefijo}Signed in{via} as {nombre}.",
	"Cuenta creada. ": "Account created. ",
	" con {p}": " with {p}",
	"Sesión cerrada.": "Signed out.",
	"Idioma: {v}.": "Language: {v}.",
	"Densidad: {v}.": "Density: {v}.",
	"Contraseña cambiada. Inicia sesión con la nueva.": "Password changed. Sign in with the new one.",
	"Email o contraseña incorrectos. Revisa los dos campos o entra con la cuenta demo.": "Wrong email or password. Check both fields or use the demo account.",
	"Usa otro email o vuelve a iniciar sesión con este.": "Use another email or sign in with this one.",
	"Ese email ya está registrado. Inicia sesión o usa otro email.": "That email is already registered. Sign in or use another email.",
	"Ejemplo: nombre@alumno.ucjc.edu": "Example: name@alumno.ucjc.edu",
	"Escribe tu email. {pista}": "Enter your email. {pista}",
	"Al email le falta la @ o el dominio. {pista}": "The email is missing the @ or the domain. {pista}",
	"Escribe tu contraseña.": "Enter your password.",
	"tu email": "your email",
	"tu contraseña": "your password",
	email: "email",
	nombre: "name",
	contraseña: "password",
	"Escribe {faltan} para entrar.": "Enter {faltan} to sign in.",
	"El email no tiene un formato válido. {pista}": "The email format is not valid. {pista}",
	"Escribe tu nombre para que la tienda sepa cómo llamarte.": "Enter your name so the shop knows what to call you.",
	"Elige una contraseña.": "Choose a password.",
	"Rellena {faltan}.": "Fill in {faltan}.",
	"Escribe tu email para continuar.": "Enter your email to continue.",
	"Elige una contraseña nueva.": "Choose a new password.",
	"Elige una contraseña nueva para continuar.": "Choose a new password to continue.",
	" y ": " and "
};
function m(e, t = {}) {
	return (d === "en" ? ne[e] ?? e : e).replace(/\{(\w+)\}/g, (e, n) => n in t ? String(t[n]) : e);
}
var h = (e) => e.length < 2 ? e.join("") : `${e.slice(0, -1).join(", ")}${m(" y ")}${e.at(-1)}`;
Object.freeze({ ...ne });
// src/vistas.js
var g = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), _ = (e, t = "") => `<svg ${t ? `class="${t}" ` : ""}viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`, re = _("<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path class=\"arco\" d=\"M8 11V7a4 4 0 0 1 8 0v4\"/><path class=\"arco-abierto\" d=\"M8 11V7a4 4 0 0 1 7.9-.9\"/>"), v = _("<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v5M12 16.5v.01\"/>"), y = _("<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 7.5v.01\"/>"), ie = _("<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12.5l2.7 2.7L16 9.5\"/>"), ae = _("<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>"), oe = _("<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"12\" r=\"2.5\"/><path d=\"M14 10h4M14 14h4\"/>"), se = _("<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>"), ce = _("<circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/><path d=\"M3 4h2l2.4 11h10.2L20 7H6\"/>"), le = _("<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 10h18\"/>"), ue = _("<path d=\"M21 8l-9-5-9 5 9 5 9-5z\"/><path d=\"M3 8v8l9 5 9-5V8M12 13v8\"/>"), de = _("<path d=\"M3 12V4h8l9 9-8 8-9-9z\"/><circle cx=\"7.5\" cy=\"8.5\" r=\"1\"/>"), fe = _("<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9\"/>"), pe = _("<path d=\"M4 6h16M4 12h16M4 18h16\"/>"), me = _("<path d=\"M4 7h9M17 7h3M4 17h3M11 17h9\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"9\" cy=\"17\" r=\"2\"/>"), he = _("<path d=\"M7 10l5 5 5-5\"/>", "desplegar"), ge = _("<path d=\"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3\"/><path d=\"M10 17l-5-5 5-5M5 12h11\"/>"), _e = _("<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "visto") + _("<path d=\"M3 3l18 18\"/><path d=\"M10.6 6.1A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.5 7.6A17 17 0 0 0 2 12s3.5 6 10 6a10 10 0 0 0 3.7-.7\"/><path d=\"M9.9 9.9a3 3 0 0 0 4.2 4.2\"/>", "tapado"), b = (e) => String(e).trim().split(/\s+/).slice(0, 2).map((e) => e.charAt(0).toUpperCase()).join("") || "?", x = (e, t, n = !1) => `
  <p class="logo"><span class="marca${n ? " abierto" : ""}">${re}</span>Tienda UCJC</p>
  <h2 id="${e}" tabindex="-1">${m(t)}</h2>`, S = _("<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "flecha"), C = (e, t) => `<button type="submit" class="btn" data-a="${e}"><span>${m(t)}</span>${S}</button>`, w = (e) => e ? `<p id="error" class="error" role="alert">${v}<span>${g(e)}</span></p>` : "", T = (t, n) => n[t] ? `<p class="ayuda" id="${e(t)}">${v}<span>${g(n[t])}</span></p>` : "", E = {
	email: "inputmode=\"email\" autocapitalize=\"none\" spellcheck=\"false\"",
	nombre: "autocapitalize=\"words\" spellcheck=\"false\"",
	clave: "autocapitalize=\"none\" spellcheck=\"false\""
}, D = (e, n, { tipo: r, auto: i, entrada: a, valor: o = "", errores: s, ejemplo: c = "" }) => `
  <label for="${e}">${m(n)}</label>
  <input id="${e}" data-f="${e}" name="${e}" type="${r}" autocomplete="${i}" aria-required="true" ${E[a]}${c ? ` placeholder="${m(c)}"` : ""}
    ${o ? `value="${g(o)}"` : ""}${t(e, s)} />
  ${T(e, s)}`, O = (e, n, r, i) => `
  <label for="${e}">${m(n)}</label>
  <div class="clave">
    <input id="${e}" data-f="${e}" name="${e}" type="password" autocomplete="${r}" aria-required="true" placeholder="${m(n)}" ${E.clave}${t(e, i)} />
    <button type="button" class="ojo" data-a="ver" data-para="${e}" aria-pressed="false" aria-label="${m("Mostrar contraseña")}">${_e}</button>
  </div>
  ${T(e, i)}`, k = (e, t = y) => `<p class="aviso">${t}<span>${e}</span></p>`, A = (e) => `
  <div class="separa" id="etq-prov">${m(e)}</div>
  <div class="provs" role="group" aria-labelledby="etq-prov">
    ${i.map((e) => `<button type="button" class="prov" data-a="prov" data-p="${e.id}" title="${e.nombre}">${e.logo}<span class="sr">${e.nombre}</span></button>`).join("")}
  </div>`, j = (e = "Volver a iniciar sesión") => `<p class="pie"><button type="button" data-a="cancelar" class="enlace">${m(e)}</button></p>`, M = (e) => m(e === 1 ? "{n} unidad" : "{n} unidades", { n: e }), N = (e) => `${new Intl.NumberFormat(p(), {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}).format(e.totalImporte)} ${e.moneda}`, P = (e) => m("{n} uds · {importe}", {
	n: e.totalLineas,
	importe: N(e)
});
function F({ carrito: e, pago: t }) {
	return t ? m("Para completar tu pedido ({uds} · {importe}) inicia sesión.", {
		uds: M(t.totalLineas),
		importe: N(t)
	}) : e.totalLineas > 0 ? m("Tienes {uds} en el carrito: inicia sesión para comprar.", { uds: M(e.totalLineas) }) : "";
}
var I = (e) => `<p class="aviso" data-ctx>${y}<span>${g(e)}</span></p>`;
function L({ carrito: e, pago: t, pedidos: n = null, visto: r = null, antes: i = [] }) {
	let a = (e, t, n) => `<div class="fila" data-ctx><dt>${e}${m(t)}</dt><dd>${n}</dd></div>`, o = n?.totalPedidos;
	return (n ? a(ue, "Pedidos", m(o === 1 ? "{n} pedido" : "{n} pedidos", { n: o })) : "") + (r ? a(de, "Último visto", g(r.nombre)) : "") + (r && i.length ? a(de, "Vistos antes", i.map((e) => g(e.nombre)).join(", ")) : "") + (e.totalLineas > 0 ? a(ce, "Carrito", M(e.totalLineas)) : "") + (t ? a(le, "Pago en curso", P(t)) : "");
}
function ve({ valores: e, errores: t, resumen: n, exito: r, contexto: i = "" }) {
	return `
    <form class="tarjeta" novalidate aria-labelledby="titulo-login">
      ${x("titulo-login", "Inicia sesión")}
      <p class="estado ko sr">${m("Sin sesión")}</p>
      ${i ? I(i) : ""}
      ${r ? k(g(r), ie) : ""}
      ${w(n)}
      ${D("email", "Email", {
		tipo: "email",
		auto: "username",
		entrada: "email",
		valor: e.email,
		errores: t,
		ejemplo: "tu@alumno.ucjc.edu"
	})}
      ${O("password", "Contraseña", "current-password", t)}
      <p class="olvide"><button type="button" data-a="olvide" class="enlace">${m("¿Olvidaste tu contraseña?")}</button></p>
      <div class="acciones">
        ${C("in", "Iniciar sesión")}
        <button type="button" data-a="demo" class="btn-sec">${m("Entrar con la cuenta demo")}</button>
        ${A("o continúa con")}
      </div>
      <p class="pie">${m("¿No tienes cuenta?")} <button type="button" data-a="ir-registro" class="enlace">${m("Crear cuenta")}</button></p>
    </form>`;
}
function ye({ valores: e, errores: t, resumen: n }) {
	return `
    <form class="tarjeta" novalidate aria-labelledby="titulo-registro">
      ${x("titulo-registro", "Crear cuenta")}
      ${w(n)}
      ${D("reg-email", "Email", {
		tipo: "email",
		auto: "email",
		entrada: "email",
		valor: e.email,
		errores: t,
		ejemplo: "tu@alumno.ucjc.edu"
	})}
      ${D("reg-nombre", "Nombre", {
		tipo: "text",
		auto: "name",
		entrada: "nombre",
		valor: e.nombre,
		errores: t,
		ejemplo: "Nombre y apellido"
	})}
      ${O("reg-password", "Contraseña", "new-password", t)}
      <div class="acciones">
        ${C("registrar", "Registrarme")}
        ${A("o regístrate con")}
      </div>
      <p class="pie">${m("¿Ya tienes cuenta?")} <button type="button" data-a="ir-login" class="enlace">${m("Volver a iniciar sesión")}</button></p>
    </form>`;
}
function be({ proveedor: e, cuentas: t }) {
	return `
    <section class="tarjeta" aria-labelledby="titulo-selector">
      ${x("titulo-selector", m("Elige una cuenta de {p}", { p: e.nombre }))}
      ${k(m("Esto es una <strong>simulación</strong> y no se conecta con {p}.", { p: e.nombre }))}
      <ul class="cuentas">
        ${t.map((e) => `
    <li><button type="button" class="cuenta" data-a="cuenta" data-email="${g(e.email)}">
      <span class="av" aria-hidden="true">${g(b(e.nombre))}</span>
      <span class="txt"><span class="nombre">${g(e.nombre)}</span><span class="correo">${g(e.email)}</span></span>
    </button></li>`).join("")}
        <li><button type="button" class="cuenta" data-a="otra">
          <span class="av" aria-hidden="true">+</span><span class="txt"><span class="nombre">${m("Usar otra cuenta")}</span></span>
        </button></li>
      </ul>
      ${j("Cancelar")}
    </section>`;
}
function xe({ proveedor: e, valores: t, errores: n, resumen: r }) {
	return `
    <form class="tarjeta" novalidate aria-labelledby="titulo-otra">
      ${x("titulo-otra", m("Usar otra cuenta de {p}", { p: e.nombre }))}
      ${k(m("Esto es una <strong>simulación</strong> y no se conecta con {p}.", { p: e.nombre }))}
      ${w(r)}
      ${D("prov-email", "Email", {
		tipo: "email",
		auto: "email",
		entrada: "email",
		valor: t.email,
		errores: n,
		ejemplo: "tu@correo.com"
	})}
      <div class="acciones">
        ${C("continuar", "Continuar")}
      </div>
      <p class="pie"><button type="button" data-a="volver-cuentas" class="enlace">${m("Volver a elegir cuenta")}</button></p>
    </form>`;
}
function Se({ valores: e, errores: t, resumen: n }) {
	return `
    <form class="tarjeta" novalidate aria-labelledby="titulo-olvide">
      ${x("titulo-olvide", "Recupera tu contraseña")}
      ${k(m("Esto es una <strong>simulación</strong> y no se envía ningún correo."))}
      ${w(n)}
      ${D("rec-email", "Email de tu cuenta", {
		tipo: "email",
		auto: "email",
		entrada: "email",
		valor: e.email,
		errores: t,
		ejemplo: "tu@alumno.ucjc.edu"
	})}
      <div class="acciones">
        ${C("enviar-enlace", "Enviar enlace")}
      </div>
      ${j()}
    </form>`;
}
function Ce({ email: e }) {
	return `
    <section class="tarjeta" aria-labelledby="titulo-enlace">
      ${x("titulo-enlace", "Revisa tu correo")}
      ${k(m("Esto es una <strong>simulación</strong> y no se ha enviado ningún correo."))}
      <p class="texto">${m("Si <strong>{email}</strong> está registrado, recibirá un enlace para elegir una contraseña nueva.", { email: g(e) })}</p>
      <div class="acciones">
        <button type="button" class="btn" data-a="abrir-enlace"><span>${m("Abrir el enlace del correo (demo)")}</span>${S}</button>
      </div>
      ${j()}
    </section>`;
}
function we({ errores: e, resumen: t }) {
	return `
    <form class="tarjeta" novalidate aria-labelledby="titulo-nueva">
      ${x("titulo-nueva", "Elige una contraseña nueva")}
      ${w(t)}
      ${O("nueva-password", "Contraseña nueva", "new-password", e)}
      <div class="acciones">
        ${C("guardar-clave", "Guardar contraseña")}
      </div>
      ${j()}
    </form>`;
}
var Te = (e) => e.toLocaleTimeString(p(), {
	hour: "2-digit",
	minute: "2-digit"
}), R = (e, t, n, r, i) => `
  <div class="fila pref"><label for="pref-${e}">${t}${m(n)}</label>
    <span class="selector"><select id="pref-${e}" data-pref="${e}">${Object.entries(r).map(([t, n]) => `<option value="${t}"${e === "idioma" ? ` lang="${t}"` : ""}${t === i ? " selected" : ""}>${e === "idioma" ? n : m(n)}</option>`).join("")}</select>${he}</span></div>`;
function Ee(e, t = /* @__PURE__ */ new Date(), n = l, r = {
	carrito: { totalLineas: 0 },
	pago: null,
	pedidos: null,
	visto: null
}) {
	let i = (e, t, n) => `<div class="fila"><dt>${e}${m(t)}</dt><dd>${n}</dd></div>`;
	return `
    <section class="tarjeta" aria-labelledby="titulo-sesion">
      ${x("titulo-sesion", "Tu cuenta", !0)}
      <div class="perfil">
        <span class="avatar" aria-hidden="true">${g(b(e.nombre))}</span>
        <p class="nombre">${g(e.nombre)}</p>
        <p class="estado ok">${m("Sesión activa")}</p>
      </div>
      <dl class="datos">
        ${i(ae, "Email", g(e.email))}
        ${i(oe, "ID de usuario", `<code>${g(e.id)}</code>`)}
        ${i(se, "Inicio de sesión", `<time datetime="${t.toISOString()}">${Te(t)}</time>`)}
        ${L(r)}
      </dl>
      <section class="datos prefs" aria-labelledby="titulo-prefs">
        <h3 id="titulo-prefs">${me}${m("Preferencias")}</h3>
        ${R("idioma", fe, "Idioma", s, n.idioma)}
        ${R("densidad", pe, "Densidad", c, n.densidad)}
      </section>
      <div class="acciones">
        <button type="button" data-a="out" class="danger">${ge}${m("Cerrar sesión")}</button>
      </div>
    </section>`;
}
// src/lector.js
var z = (e, t) => Object.fromEntries(t.map((t) => [t, e.querySelector(`[data-f="${t}"]`)?.value ?? ""])), B = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, V = () => m("Ejemplo: nombre@alumno.ucjc.edu"), H = () => m("Escribe tu email. {pista}", { pista: V() }), U = () => m("Al email le falta la @ o el dominio. {pista}", { pista: V() }), W = () => m("El email no tiene un formato válido. {pista}", { pista: V() }), G = (e, t) => ({
	ok: e.length === 0,
	errores: e,
	resumen: e.length ? t : ""
});
function De({ email: e = "", password: t = "" }) {
	let n = e.trim(), r = [], i = [];
	return n ? B.test(n) || r.push({
		campo: "email",
		mensaje: U()
	}) : (r.push({
		campo: "email",
		mensaje: H()
	}), i.push(m("tu email"))), t || (r.push({
		campo: "password",
		mensaje: m("Escribe tu contraseña.")
	}), i.push(m("tu contraseña"))), G(r, i.length ? m("Escribe {faltan} para entrar.", { faltan: h(i) }) : W());
}
function Oe({ email: e = "", nombre: t = "", password: n = "" }) {
	let r = e.trim(), i = [], a = [];
	return r ? B.test(r) || i.push({
		campo: "reg-email",
		mensaje: U()
	}) : (i.push({
		campo: "reg-email",
		mensaje: H()
	}), a.push(m("email"))), t.trim() || (i.push({
		campo: "reg-nombre",
		mensaje: m("Escribe tu nombre para que la tienda sepa cómo llamarte.")
	}), a.push(m("nombre"))), n || (i.push({
		campo: "reg-password",
		mensaje: m("Elige una contraseña.")
	}), a.push(m("contraseña"))), G(i, a.length ? m("Rellena {faltan}.", { faltan: h(a) }) : W());
}
function K({ email: e = "" }, t) {
	let n = e.trim();
	return n ? B.test(n) ? G([], "") : G([{
		campo: t,
		mensaje: U()
	}], W()) : G([{
		campo: t,
		mensaje: H()
	}], m("Escribe tu email para continuar."));
}
function ke({ password: e = "" }) {
	return e ? G([], "") : G([{
		campo: "nueva-password",
		mensaje: m("Elige una contraseña nueva.")
	}], m("Elige una contraseña nueva para continuar."));
}
// src/cuentas.js
var q = [
	{
		id: "u-demo",
		email: "demo@alumno.ucjc.edu",
		nombre: "Usuario demo",
		password: "demo",
		demo: !0
	},
	{
		id: "u-juanperez",
		email: "juan.perez@alumno.ucjc.edu",
		nombre: "Juan Pérez",
		password: "juan123",
		demo: !0
	},
	{
		id: "u-mariagarcia",
		email: "maria.garcia@alumno.ucjc.edu",
		nombre: "María García",
		password: "maria456",
		demo: !0
	}
], Ae = {
	email: q[0].email,
	password: q[0].password
}, J = (e) => (e || "").trim().toLowerCase(), Y = ({ id: e, email: t, nombre: n }) => ({
	id: e,
	email: t,
	nombre: n
});
function je(e) {
	let t = J(e);
	return q.some((e) => e.email === t);
}
function Me(e, t) {
	let n = J(e), r = q.find((e) => e.email === n && e.password !== null && e.password === t);
	return r ? Y(r) : null;
}
function Ne({ email: e, nombre: t, password: n }) {
	let r = {
		id: `u-${q.length + 1}`,
		email: J(e),
		nombre: t.trim(),
		password: n ?? null
	};
	return q.push(r), Y(r);
}
var Pe = () => q.filter((e) => e.demo).map(Y);
function Fe(e) {
	return J(e).split("@")[0].replace(/[._+-]+/g, " ").trim().replace(/(^|\s)(\S)/g, (e, t, n) => t + n.toUpperCase()) || "Usuario";
}
function Ie(e) {
	let t = J(e), n = q.find((e) => e.email === t);
	return n ? {
		cuenta: Y(n),
		nueva: !1
	} : {
		cuenta: Ne({
			email: t,
			nombre: Fe(t),
			password: null
		}),
		nueva: !0
	};
}
function Le(e, t) {
	let n = q.find((t) => t.email === J(e));
	return n ? (n.password = t, !0) : !1;
}
// src/foco.js
var Re = (e, t) => e.querySelector(`[data-f="${t}"]`)?.focus(), ze = (e) => e.querySelector("h2")?.focus(), Be = (e, t) => e.querySelector(t)?.focus(), Ve = "ucjc:identidad:sesion-cambiada@1";
function X(e) {
	let t = {
		autenticado: !!e,
		usuario: e ? {
			id: e.id,
			email: e.email,
			nombre: e.nombre
		} : null,
		momento: (/* @__PURE__ */ new Date()).toISOString()
	};
	window.dispatchEvent(new CustomEvent(Ve, { detail: t }));
}
var He = "ucjc:identidad:preferencias-cambiadas@1";
function Ue({ idioma: e, densidad: t }) {
	let n = {
		idioma: e,
		densidad: t,
		momento: (/* @__PURE__ */ new Date()).toISOString()
	};
	window.dispatchEvent(new CustomEvent(He, { detail: n }));
}
// src/entrantes.js
var We = "ucjc:compra:carrito-cambiado@1", Ge = "ucjc:compra:checkout-iniciado@1", Ke = "ucjc:datos:lista-pedidos-cambiada@1", qe = "ucjc:descubrimiento:seleccion-cambiada@1", Je = "ucjc:compra:carrito-cambiado@2", Ye = "ucjc:datos:lista-pedidos-cambiada@2", Z = (e) => typeof e == "string" && e.trim() !== "", Q = (e, t) => typeof e == "number" && Number.isFinite(e) && e >= t;
function Xe(e) {
	return !e || !Array.isArray(e.lineas) || !Number.isInteger(e.totalLineas) || e.totalLineas < 0 ? null : e.lineas.every((e) => e && Z(e.productoId) && Z(e.nombre) && Q(e.precio, 0) && Number.isInteger(e.cantidad) && e.cantidad >= 1) ? { totalLineas: e.totalLineas } : null;
}
function Ze(e) {
	return !e || !Number.isInteger(e.totalLineas) || e.totalLineas < 1 || !Q(e.totalImporte, 0) || !/^[A-Z]{3}$/.test(e.moneda ?? "") ? null : {
		totalLineas: e.totalLineas,
		totalImporte: e.totalImporte,
		moneda: e.moneda
	};
}
function $(e) {
	return !e || !(e.usuarioId === null || Z(e.usuarioId)) || !Number.isInteger(e.totalPedidos) || e.totalPedidos < 0 || !(e.ultimoPedidoId === null || Z(e.ultimoPedidoId)) ? null : {
		usuarioId: e.usuarioId,
		totalPedidos: e.totalPedidos
	};
}
function Qe(e) {
	return e ? e.productoId === null ? e.nombre === null && e.precio === null ? { productoId: null } : null : !Z(e.productoId) || !Z(e.nombre) || !Q(e.precio, 0) ? null : {
		productoId: e.productoId,
		nombre: e.nombre
	} : null;
}
function $e(e) {
	let t = Xe(e);
	return !t || !/^[A-Z]{3}$/.test(e.moneda ?? "") ? null : {
		...t,
		moneda: e.moneda
	};
}
var et = [
	"carga",
	"pedido",
	"logout",
	"login"
];
function tt(e) {
	let t = $(e);
	return !t || !et.includes(e.causa) || !Number.isInteger(e.revision) || e.revision < 1 ? null : {
		...t,
		causa: e.causa,
		revision: e.revision
	};
}
// src/vistos.js
var nt = "ucjc-identidad:vistos:", rt = /* @__PURE__ */ new Map(), it = (e) => Array.isArray(e) ? e.filter((e) => e && typeof e.productoId == "string" && typeof e.nombre == "string").slice(0, 4) : [];
function at(e) {
	if (!e) return [];
	let t;
	try {
		t = localStorage.getItem(nt + e);
	} catch {
		return it(rt.get(e));
	}
	try {
		return it(JSON.parse(t));
	} catch {
		return [];
	}
}
function ot(e, t) {
	if (!e || !t) return [];
	let n = [{
		productoId: t.productoId,
		nombre: t.nombre
	}, ...at(e).filter((e) => e.productoId !== t.productoId)].slice(0, 4);
	try {
		localStorage.setItem(nt + e, JSON.stringify(n));
	} catch {
		rt.set(e, n);
	}
	return n;
}
// src/ucjc-identidad.js
var st = class e extends HTMLElement {
	#e = null;
	#t = "login";
	#n = "";
	#r = {};
	#i = {
		email: "",
		nombre: ""
	};
	#a = "login";
	#o = "";
	#s = "";
	#c = "";
	#l = null;
	#u = ee();
	#d = { totalLineas: 0 };
	#f = null;
	#p = null;
	#m = /* @__PURE__ */ new Map();
	#h = null;
	#g = [];
	connectedCallback() {
		window.ucjcCampus?.version !== "1" && console.warn("[identidad] sin campus: uso los valores de reserva y window.dispatchEvent"), this.shadowRoot || (this.attachShadow({ mode: "open" }), this.shadowRoot.innerHTML = "<style>\n:host{--blanco:var(--ucjc-panel,#fff);--tinta:var(--ucjc-ink,#0b1f45);--gris:var(--ucjc-muted,#6d7587);--marino:var(--ucjc-brand,#0b2a5c);\n--fondo:var(--ucjc-brand-bright,#1262d4);--fondo-osc:var(--ucjc-brand,#0d57c4);--borde-campo:var(--ucjc-mist,#d6dee9);\n--rojo:var(--ucjc-warn,#c5221f);--rojo-fondo:var(--ucjc-warn,#961628);--tinte:var(--ucjc-brand,#03123a);--sombra:var(--ucjc-ink,#021650);\n--foco:color-mix(in srgb,var(--fondo) 30%,var(--blanco));--halo:color-mix(in srgb,var(--foco) 38%,transparent);\n--rojo-claro:color-mix(in srgb,var(--rojo) 40%,var(--blanco));--rojo-claro2:color-mix(in srgb,var(--rojo) 25%,var(--blanco));\n--ok:color-mix(in srgb,var(--ucjc-leaf,#2e9e6a) 55%,var(--blanco));\n--radio:var(--ucjc-radius,6px);--fuente:var(--ucjc-font-sans,system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif);--titulo:var(--ucjc-font-display,var(--fuente));\n--muelle:cubic-bezier(.34,1.56,.64,1);--suave:var(--ucjc-ease,cubic-bezier(.2,.8,.2,1));--alto:2.75rem;--esp:var(--ucjc-space,.75rem);--esp-lg:var(--ucjc-space-lg,1.25rem);\ndisplay:block;font:15px/1.5 var(--fuente);color:var(--blanco)}\n*{box-sizing:border-box}\nbutton{font:inherit;color:inherit;cursor:pointer;scroll-margin-block:6rem}\n\n.escena{position:relative;isolation:isolate;overflow:hidden;border-radius:20px;display:grid;grid-template-columns:minmax(0,1fr);\njustify-items:center;align-items:center;padding:var(--esp-lg) .6rem;container:escena/inline-size;\nbackground:radial-gradient(60% 70% at 50% 45%,var(--fondo) 0%,transparent 75%),linear-gradient(180deg,var(--fondo) 0%,var(--fondo-osc) 100%)}\n@container escena (max-width:36rem){.escena .contenedor{min-height:49.5rem}}\n\n.contenedor{container:pieza/inline-size;width:100%;max-width:29rem;min-height:47rem;display:grid;align-items:center}\n#raiz{position:relative}\n.tarjeta{width:100%;padding:2.4rem 1.5rem 2rem;border-radius:24px;\nbackground:linear-gradient(180deg,color-mix(in srgb,var(--blanco) 10%,transparent),color-mix(in srgb,var(--blanco) 7%,transparent));\n-webkit-backdrop-filter:blur(12px) saturate(115%);backdrop-filter:blur(12px) saturate(115%);\nborder:1px solid color-mix(in srgb,var(--blanco) 32%,transparent);\nbox-shadow:inset 0 1px 0 color-mix(in srgb,var(--blanco) 22%,transparent),inset 0 0 2.5rem color-mix(in srgb,var(--blanco) 5%,transparent),0 24px 48px -28px color-mix(in srgb,var(--sombra) 45%,transparent)}\n@container pieza (min-width:24rem){.tarjeta{padding-inline:min(19.5cqi,5.6rem)}}\n@container pieza (max-width:23.99rem){.tarjeta{padding:1.8rem 1.15rem 1.5rem}.logo{margin-bottom:1.4rem;font-size:1.3rem;gap:.5rem}\n.marca{width:2rem;height:2rem}h2{font-size:1.5rem}.btn-sec{font-size:.93rem}.provs{gap:var(--esp)}}\n\n.logo{display:flex;align-items:center;justify-content:center;gap:.6rem;margin:0 0 1.7rem;font-family:var(--titulo);font-size:1.55rem;font-weight:700;letter-spacing:-.015em;line-height:1.2}\n.marca{flex:none;display:grid;place-items:center;width:2.3rem;height:2.3rem;border-radius:11px;\nbackground:color-mix(in srgb,var(--blanco) 14%,transparent);border:1px solid color-mix(in srgb,var(--blanco) 35%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--blanco) 30%,transparent)}\n.marca svg{width:1.2rem;height:1.2rem;overflow:visible}\n.arco-abierto,.marca.abierto .arco{display:none}\n.marca.abierto .arco-abierto{display:inline}\nh2{margin:0 0 1.35rem;font-family:var(--titulo);font-size:1.75rem;line-height:1.2;font-weight:700;letter-spacing:-.015em;scroll-margin-block:6rem}\nh2:focus{outline:none}\n\nlabel{display:block;margin:1.3rem 0 .5rem;font-size:.95rem;line-height:1.2}\n:is(h2,.estado,.aviso,.error)+label{margin-top:0}\ninput{width:100%;height:var(--alto);padding:0 1rem;font:inherit;font-size:max(16px,1rem);color:var(--tinta);background:var(--blanco);\nborder:1px solid var(--borde-campo);border-radius:var(--radio);box-shadow:0 1px 2px color-mix(in srgb,var(--sombra) 8%,transparent);scroll-margin-block:6rem;\ntransition:box-shadow .2s,border-color .2s}\ninput::placeholder{color:var(--gris);font-size:.9rem}\ninput:hover{border-color:color-mix(in srgb,var(--borde-campo) 70%,var(--fondo))}\ninput:focus{outline:2px solid var(--foco);outline-offset:2px;border-color:color-mix(in srgb,var(--fondo) 50%,var(--blanco));box-shadow:0 0 0 6px var(--halo),0 0 22px 2px color-mix(in srgb,var(--foco) 45%,transparent)}\ninput[aria-invalid=\"true\"]{border:2px solid var(--rojo);box-shadow:0 0 0 4px color-mix(in srgb,var(--rojo-claro) 22%,transparent)}\n.clave{position:relative}\n.clave input{padding-right:2.9rem}\n.ojo{position:absolute;right:0;top:0;width:var(--alto);height:var(--alto);display:grid;place-items:center;padding:0;border:0;\nborder-radius:0 5px 5px 0;background:none;color:var(--gris)}\n.ojo:hover{color:var(--tinta);background:color-mix(in srgb,var(--fondo) 8%,var(--blanco))}\n.ojo:active{background:color-mix(in srgb,var(--fondo) 15%,var(--blanco))}\n.ojo:focus-visible{outline:2px solid var(--fondo);outline-offset:-4px}\n.ojo svg{width:1.05rem;height:1.05rem}\n.ojo .tapado,.ojo[aria-pressed=\"true\"] .visto{display:none}\n.ojo[aria-pressed=\"true\"] .tapado{display:inline}\n\n.ayuda{display:flex;gap:.45rem;align-items:flex-start;margin:.45rem 0 0;font-size:.85rem;font-weight:600}\n.ayuda svg{flex:none;width:1rem;height:1rem;margin-top:.12rem;color:var(--rojo-claro2)}\n.error{display:flex;gap:.55rem;align-items:flex-start;margin:0 0 1.1rem;padding:.65rem .85rem;border-radius:10px;\nbackground:var(--rojo-fondo);border:1px solid color-mix(in srgb,var(--rojo-claro2) 75%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--blanco) 12%,transparent);font-size:.88rem}\n.error svg{flex:none;width:1.05rem;height:1.05rem;margin-top:.1rem;color:var(--rojo-claro2)}\n.aviso{display:flex;gap:.55rem;align-items:flex-start;margin:0 0 1.1rem;padding:.6rem .8rem;border-radius:6px;\nbackground:color-mix(in srgb,var(--tinte) 28%,transparent);border:1px solid color-mix(in srgb,var(--blanco) 28%,transparent);font-size:.88rem}\n.aviso svg{flex:none;width:1.05rem;height:1.05rem;margin-top:.12rem;color:var(--foco)}\n.texto{margin:0 0 1.4rem;font-size:.95rem;overflow-wrap:anywhere}\n\n.enlace{position:relative;padding:0;border:0;font-size:.95rem;\nbackground:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .3s var(--suave),opacity .15s}\n.enlace::after{content:\"\";position:absolute;inset:-.7rem -.25rem}\n.enlace:hover,.enlace:focus-visible{background-size:100% 1px}\n.enlace:active{opacity:.75}\n.olvide{margin:.8rem 0 1.9rem}\n.acciones{display:grid;gap:var(--esp);margin-top:1.9rem}\n.olvide+.acciones{margin-top:0}\n\n.btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:2.9rem;padding:.55rem 1rem;line-height:1.25;border:0;border-radius:var(--radio);\nfont-size:1.08rem;font-weight:600;color:var(--blanco);background:var(--marino);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--blanco) 8%,transparent);\ntransition:background-color .25s,transform .35s var(--muelle),box-shadow .3s}\n.flecha{flex:none;width:0;height:1.05rem;margin-left:0;opacity:0;transform:translateX(-.4rem);\ntransition:width .3s var(--muelle),margin-left .3s var(--muelle),opacity .2s,transform .35s var(--muelle)}\n.btn:hover{background:color-mix(in srgb,var(--marino) 85%,var(--blanco));transform:translateY(-2px);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--blanco) 10%,transparent),0 14px 22px -14px color-mix(in srgb,var(--sombra) 90%,transparent)}\n.btn:hover .flecha,.btn:focus-visible .flecha{width:1.05rem;margin-left:.5rem;opacity:1;transform:none}\n.btn:active{background:color-mix(in srgb,var(--marino) 75%,var(--tinta));transform:translateY(0) scale(.98);box-shadow:inset 0 2px 4px color-mix(in srgb,var(--sombra) 25%,transparent);transition-duration:.08s}\n.btn:active .flecha{transform:translateX(.2rem)}\n.btn-sec{min-height:var(--alto);padding:.45rem .8rem;line-height:1.25;border-radius:var(--radio);font-weight:600;background:color-mix(in srgb,var(--tinte) 22%,transparent);border:1px solid color-mix(in srgb,var(--blanco) 85%,transparent);\ntransition:background-color .25s,transform .35s var(--muelle),box-shadow .3s}\n.btn-sec:hover{background:color-mix(in srgb,var(--tinte) 34%,transparent);transform:translateY(-2px);box-shadow:0 12px 20px -14px color-mix(in srgb,var(--sombra) 85%,transparent)}\n.btn-sec:active{transform:translateY(0) scale(.98);background:color-mix(in srgb,var(--tinte) 42%,transparent);transition-duration:.08s}\n.separa{margin:1rem 0 .3rem;text-align:center;font-size:.95rem}\n.provs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.35rem}\n.prov{display:grid;place-items:center;height:var(--alto);padding:0;border:1px solid var(--borde-campo);border-radius:var(--radio);background:var(--blanco);color:var(--tinta);\nbox-shadow:0 1px 2px color-mix(in srgb,var(--sombra) 8%,transparent);transition:transform .35s var(--muelle),box-shadow .3s,border-color .25s,background-color .25s}\n.prov svg{width:1.2rem;height:1.2rem;transition:transform .4s var(--muelle)}\n.prov:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--borde-campo) 70%,var(--fondo));box-shadow:0 14px 22px -12px color-mix(in srgb,var(--sombra) 65%,transparent)}\n.prov:hover svg{transform:scale(1.18) rotate(-8deg)}\n.prov:active{transform:translateY(0) scale(.95);background:color-mix(in srgb,var(--fondo) 8%,var(--blanco));box-shadow:none;transition-duration:.08s}\n.pie{margin:1.75rem 0 0;text-align:center;font-size:.8rem}\n.pie .enlace{font-size:.8rem;font-weight:700}\n:is(.btn,.btn-sec,.prov,.cuenta,.danger,.enlace):focus-visible{outline:2px solid var(--foco);outline-offset:3px;box-shadow:0 0 0 6px var(--halo)}\n\n.cuentas{list-style:none;margin:0;padding:0;display:grid;gap:.6rem}\n.cuenta{display:flex;align-items:center;gap:.8rem;width:100%;min-height:3.6rem;padding:.55rem .85rem;text-align:left;color:var(--blanco);\nborder:1px solid color-mix(in srgb,var(--blanco) 85%,transparent);border-radius:10px;background:color-mix(in srgb,var(--tinte) 20%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--blanco) 14%,transparent);\ntransition:transform .35s var(--muelle),box-shadow .3s,border-color .25s,background-color .25s}\n.cuenta:hover{transform:translateY(-2px);border-color:var(--blanco);background:color-mix(in srgb,var(--tinte) 32%,transparent);box-shadow:0 12px 20px -12px color-mix(in srgb,var(--sombra) 70%,transparent)}\n.cuenta:active{transform:scale(.98);transition-duration:.08s}\n.av{flex:none;width:2.3rem;height:2.3rem;border-radius:50%;display:grid;place-items:center;color:var(--blanco);font-size:.85rem;font-weight:700;\nbackground:linear-gradient(135deg,color-mix(in srgb,var(--fondo) 80%,var(--blanco)),var(--marino));box-shadow:0 0 0 2px color-mix(in srgb,var(--blanco) 35%,transparent)}\n.cuenta[data-a=\"otra\"] .av{background:color-mix(in srgb,var(--blanco) 16%,transparent);font-size:1.25rem;font-weight:400}\n.cuenta .txt{min-width:0;display:grid}\n.cuenta .nombre{font-weight:650}\n.cuenta .correo{font-size:.82rem;overflow-wrap:anywhere}\n\n.estado{display:inline-flex;align-items:center;gap:.45rem;margin:0;padding:.2rem .75rem;border-radius:999px;font-size:.8rem;\nfont-weight:650;background:color-mix(in srgb,var(--tinte) 32%,transparent);border:1px solid color-mix(in srgb,var(--blanco) 30%,transparent)}\n.estado::before{content:\"\";width:.5rem;height:.5rem;border-radius:50%;background:var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 25%,transparent)}\n.perfil{display:grid;justify-items:center;text-align:center;margin:0 0 .9rem;padding:1.5rem 1rem 1.25rem;border-radius:14px;\nbackground:color-mix(in srgb,var(--tinte) 24%,transparent);border:1px solid color-mix(in srgb,var(--blanco) 25%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--blanco) 12%,transparent)}\n.avatar{position:relative;display:grid;place-items:center;width:4.5rem;height:4.5rem;border-radius:50%;font-weight:700;font-size:1.45rem;letter-spacing:.02em;\nbackground:linear-gradient(135deg,color-mix(in srgb,var(--fondo) 80%,var(--blanco)),var(--marino));box-shadow:0 0 0 3px color-mix(in srgb,var(--blanco) 40%,transparent),0 0 0 8px color-mix(in srgb,var(--blanco) 8%,transparent),0 14px 26px -12px color-mix(in srgb,var(--sombra) 90%,transparent)}\n.avatar::after{content:\"\";position:absolute;right:.15rem;bottom:.15rem;width:.9rem;height:.9rem;border-radius:50%;background:var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--fondo) 85%,var(--tinta))}\n.perfil .nombre{margin:1rem 0 .55rem;font-size:1.35rem;font-weight:700;letter-spacing:-.01em;line-height:1.2;overflow-wrap:anywhere}\n.datos{margin:0 0 1.6rem;padding:0 .9rem;border-radius:14px;background:color-mix(in srgb,var(--tinte) 24%,transparent);border:1px solid color-mix(in srgb,var(--blanco) 25%,transparent)}\n.fila{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:.25rem 1rem;padding:.75rem 0}\n.fila+.fila{border-top:1px solid color-mix(in srgb,var(--blanco) 16%,transparent)}\n.datos dt{display:flex;align-items:center;gap:.5rem;font-size:.82rem}\n.datos dt svg{flex:none;width:1.05rem;height:1.05rem;color:var(--foco)}\n.datos dd{margin:0;min-width:0;text-align:right;font-weight:600;font-size:.9rem;overflow-wrap:anywhere}\n.prefs{padding-top:.85rem;padding-bottom:.3rem}\n.prefs h3{display:flex;align-items:center;gap:.5rem;margin:0 0 .3rem;font-size:.9rem;font-weight:650;letter-spacing:.01em;line-height:1.3}\n.prefs h3 svg,.prefs label svg{flex:none;width:1.05rem;height:1.05rem;color:var(--foco)}\n.prefs .fila{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.45rem .75rem;padding:.6rem 0}\n.prefs label{display:flex;align-items:center;gap:.5rem;margin:0;font-size:.82rem;line-height:1.3}\n.selector{flex:0 0 8.75rem;position:relative;isolation:isolate;display:grid;border-radius:var(--radio);\nbackground:color-mix(in srgb,var(--tinte) 22%,transparent);box-shadow:inset 0 1px 0 color-mix(in srgb,var(--blanco) 14%,transparent);transition:background-color .25s}\n.selector>*{grid-area:1/1}\n.selector:hover{background:color-mix(in srgb,var(--tinte) 36%,transparent)}\n.desplegar{z-index:-1;align-self:center;justify-self:end;width:1.1rem;height:1.1rem;margin-right:.7rem}\nselect{width:100%;height:var(--alto);margin:0;padding:0 2.3rem 0 .85rem;font:inherit;font-size:max(16px,1rem);font-weight:600;color:var(--blanco);\nbackground:transparent;-webkit-appearance:none;appearance:none;border:1px solid color-mix(in srgb,var(--blanco) 85%,transparent);border-radius:var(--radio);\ntransition:border-color .2s,box-shadow .2s}\nselect:hover{border-color:var(--blanco)}\nselect:focus{outline:2px solid var(--foco);outline-offset:3px;box-shadow:0 0 0 6px var(--halo)}\noption{color:var(--tinta);background:var(--blanco)}\n:host([data-densidad=\"compacta\"]){--esp:calc(var(--ucjc-space,.75rem)*.6);--esp-lg:calc(var(--ucjc-space-lg,1.25rem)*.6)}\n:host([data-densidad=\"compacta\"]) .fila{padding:.4rem 0}\n:host([data-densidad=\"compacta\"]) .perfil{padding:.9rem 1rem .8rem}\n:host([data-densidad=\"compacta\"]) .datos{margin-bottom:1rem}\n:host([data-densidad=\"compacta\"]) select{height:2.4rem}\n:host([data-densidad=\"compacta\"]) .prefs{padding-top:.6rem}\ncode{display:inline-block;padding:.05rem .45rem;border-radius:5px;background:color-mix(in srgb,var(--blanco) 16%,transparent);font-family:inherit;font-size:.8rem;line-height:1.6}\n.danger{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;width:100%;min-height:var(--alto);border-radius:var(--radio);font-weight:600;color:var(--blanco);\nbackground:color-mix(in srgb,var(--tinte) 22%,transparent);border:1px solid color-mix(in srgb,var(--blanco) 85%,transparent);transition:transform .35s var(--muelle),box-shadow .3s,background-color .25s,border-color .25s}\n.danger:hover{background:var(--rojo-fondo);border-color:var(--rojo-claro2);transform:translateY(-2px);box-shadow:0 12px 20px -14px color-mix(in srgb,var(--sombra) 80%,transparent)}\n.danger:active{transform:scale(.98);background:color-mix(in srgb,var(--rojo-fondo) 80%,var(--sombra));transition-duration:.08s}\n.danger svg{width:1rem;height:1rem}\n@container pieza (max-width:23.99rem){.fila{grid-template-columns:1fr}.datos dd{text-align:left}}\n@container pieza (max-width:19rem){.selector{flex-basis:100%}}\n\n.tarjeta:has(.error){padding-top:1.6rem;padding-bottom:1.35rem}\n.tarjeta:has(.error) .logo{margin-bottom:.9rem}\n.tarjeta:has(.error) h2{margin-bottom:.8rem}\n.tarjeta:has(.error) .error{margin-bottom:.7rem;padding:.5rem .75rem}\n.tarjeta:has(.error) label{margin:.75rem 0 .35rem}\n.tarjeta:has(.error) :is(h2,.estado,.aviso,.error)+label{margin-top:0}\n.tarjeta:has(.error) .ayuda{margin-top:.3rem;font-size:.8rem}\n.tarjeta:has(.error) .olvide{margin:.4rem 0 .9rem}\n.tarjeta:has(.error) .acciones{gap:.55rem;margin-top:1rem}\n.tarjeta:has(.error) .olvide+.acciones{margin-top:0}\n.tarjeta:has(.error) .separa{margin:.5rem 0 .1rem}\n.tarjeta:has(.error) .pie{margin-top:.9rem}\n@keyframes entra{from{opacity:0;transform:translateY(.75rem) scale(.985)}}\n@keyframes sube{from{opacity:0;transform:translateY(.45rem);filter:blur(3px)}}\n@keyframes avatar{from{opacity:0;transform:scale(.6)}}\n@keyframes aparece{from{opacity:0;transform:translateY(-.35rem)}}\n@keyframes alerta{from{box-shadow:0 0 0 0 color-mix(in srgb,var(--rojo-claro) 70%,transparent)}to{box-shadow:0 0 0 9px color-mix(in srgb,var(--rojo-claro) 0%,transparent)}}\n@keyframes abrir{0%{transform:translateY(3px)}55%{transform:translateY(-1.2px)}100%{transform:none}}\n@keyframes cerrar{0%{transform:translateY(-3px)}70%{transform:translateY(.6px)}100%{transform:none}}\n@keyframes latido{50%{transform:scale(1.1)}}\n@media (prefers-reduced-motion:no-preference){\n#raiz[data-anim=\"inicio\"] .tarjeta{animation:entra .5s var(--suave) both}\n#raiz[data-anim=\"sesion\"] .tarjeta>*{animation:sube .48s var(--suave) .05s both}\n#raiz[data-anim=\"sesion\"] .avatar{animation:avatar .5s var(--muelle) .2s both}\n.tarjeta[data-candado=\"abre\"] .arco-abierto{animation:abrir .6s var(--muelle) .08s both}\n.tarjeta[data-candado=\"cierra\"] .arco{animation:cerrar .5s var(--muelle) .08s both}\n.tarjeta[data-candado] .marca{animation:latido .5s var(--suave)}\n.tarjeta>:nth-child(2){animation-delay:.07s}.tarjeta>:nth-child(3){animation-delay:.09s}.tarjeta>:nth-child(4){animation-delay:.11s}\n.tarjeta>:nth-child(5){animation-delay:.13s}.tarjeta>:nth-child(6){animation-delay:.15s}.tarjeta>:nth-child(7){animation-delay:.17s}\n.tarjeta>:nth-child(n+8){animation-delay:.19s}\n#raiz .tarjeta>.igual{animation:none}\n.error,.ayuda{animation:aparece .3s var(--suave) both}\ninput[aria-invalid=\"true\"]{animation:alerta .7s ease-out 1}}\n@media (prefers-reduced-motion:reduce){:host :is(*,*::before,*::after){transition:none;animation:none}\n:host :is(.btn,.btn-sec,.prov,.cuenta,.danger,.enlace,.ojo):is(:hover,:active),:host .prov:hover svg,:host .btn:active .flecha{transform:none}}\n@media (forced-colors:active){.tarjeta,.estado,.aviso,.perfil{border:1px solid CanvasText}:focus-visible{outline-color:Highlight}\nselect{appearance:auto}.desplegar{display:none}}\n.sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0}\n</style><div class=\"sr\" id=\"vivo\" role=\"status\"></div>\n        <div class=\"escena\"><div class=\"contenedor\"><div id=\"raiz\"></div></div></div>", this.shadowRoot.addEventListener("keydown", (e) => {
			e.key === "Escape" && [
				"selector",
				"otra",
				"olvide",
				"enlace",
				"nueva"
			].includes(this.#t) && (e.stopPropagation(), this.#F());
		})), this.dataset.densidad = this.#u.densidad, f(this.#u.idioma), this.#_(), this.#A(null, "inicio"), X(this.#e), Ue(this.#u);
	}
	disconnectedCallback() {
		this.#g.forEach((e) => e()), this.#g = [];
	}
	#_() {
		let e = typeof window.ucjcCampus?.escuchar == "function" ? window.ucjcCampus.escuchar : (e, t) => (window.addEventListener(e, t), () => window.removeEventListener(e, t));
		this.#g.forEach((e) => e()), this.#g = [
			e(We, (e) => this.#v(e.detail)),
			e(Ge, (e) => this.#b(e.detail)),
			e(Ke, (e) => this.#S(e.detail)),
			e(qe, (e) => this.#T(e.detail)),
			e(Je, (e) => this.#y($e(e.detail))),
			e(Ye, (e) => this.#C(e.detail))
		];
	}
	#v(e) {
		this.#y(Xe(e));
	}
	#y(e) {
		e && (this.#d = e, e.totalLineas === 0 && (this.#f = null), this.#D());
	}
	#b(e) {
		let t = Ze(e);
		if (t) {
			if (this.#f = t, this.#e) return this.#D(), n(this.shadowRoot, m("Pago en curso: {resumen}.", { resumen: P(t) }));
			this.#x();
		}
	}
	#x() {
		this.#t === "login" ? this.#D() : (this.#P(), this.#N("login", null)), typeof this.scrollIntoView == "function" && this.scrollIntoView({
			behavior: "smooth",
			block: "center"
		}), Re(this.shadowRoot, "email"), n(this.shadowRoot, m("Para completar tu pedido, inicia sesión."));
	}
	#S(e) {
		this.#w($(e));
	}
	#C(e) {
		let t = tt(e);
		if (!t) return;
		let n = t.usuarioId === null ? "" : `u:${t.usuarioId}`;
		t.revision <= (this.#m.get(n) ?? 0) || (this.#m.set(n, t.revision), this.#w(t));
	}
	#w(e) {
		e && (this.#p = {
			usuarioId: e.usuarioId,
			totalPedidos: e.totalPedidos
		}, this.#D());
	}
	#T(e) {
		let t = Qe(e);
		t && t.productoId !== null && (this.#e ? ot(this.#e.id, t) : this.#h = t, this.#D());
	}
	#E() {
		let e = this.#p, t = e && this.#e && e.usuarioId === this.#e.id && e.totalPedidos > 0 ? e : null, n = this.#e ? at(this.#e.id) : [], r = this.#e ? n[0] ?? null : this.#h;
		return {
			carrito: this.#d,
			pago: this.#f,
			pedidos: t,
			visto: r,
			antes: n.slice(1)
		};
	}
	#D() {
		let e = this.shadowRoot?.getElementById("raiz");
		if (e) {
			if (this.#e) {
				let t = e.querySelector("dl.datos");
				if (!t) return;
				t.querySelectorAll("[data-ctx]").forEach((e) => e.remove()), t.insertAdjacentHTML("beforeend", L(this.#E()));
			} else if (this.#t === "login") {
				let t = F(this.#E()), n = e.querySelector("p[data-ctx]");
				t ? n ? n.querySelector("span").textContent = t : e.querySelector(".estado")?.insertAdjacentHTML("afterend", I(t)) : n?.remove();
			}
		}
	}
	static #O = {
		login: 0,
		registro: 1,
		selector: 1,
		olvide: 1,
		otra: 2,
		enlace: 2,
		nueva: 3
	};
	#k(t, n) {
		let r = e.#O;
		return r[n] >= r[t] ? "adelante" : "atras";
	}
	#A(e = null, t = "") {
		let n = this.shadowRoot.getElementById("raiz");
		n.dataset.anim = t, n.lang = this.#u.idioma;
		let r = n.querySelector(".tarjeta"), i = r ? r.getBoundingClientRect().height : 0, o = new Set(r ? [...r.children].map((e) => (e.classList.remove("igual"), e.outerHTML)) : []), s = {
			valores: this.#i,
			errores: this.#r,
			resumen: this.#n
		}, c = this.#c;
		if (this.#c = "", this.#e) n.innerHTML = Ee(this.#e, this.#l ?? /* @__PURE__ */ new Date(), this.#u, this.#E());
		else {
			let e = a(this.#o);
			n.innerHTML = {
				login: () => ve({
					...s,
					exito: c,
					contexto: F(this.#E())
				}),
				registro: () => ye(s),
				selector: () => be({
					proveedor: e,
					cuentas: Pe()
				}),
				otra: () => xe({
					...s,
					proveedor: e
				}),
				olvide: () => Se(s),
				enlace: () => Ce({ email: this.#s }),
				nueva: () => we(s)
			}[this.#t]();
		}
		if (this.#M(n), this.#j(n.querySelector(".tarjeta"), {
			antes: o,
			altoAntes: i,
			anim: t
		}), e === "titulo") ze(this.shadowRoot);
		else if (e === "error") {
			let e = Object.keys(this.#r)[0];
			e && Re(this.shadowRoot, e);
		} else e?.sel && Be(this.shadowRoot, e.sel);
	}
	#j(e, { antes: t, altoAntes: n, anim: r }) {
		if (!e) return;
		let i = (e) => e.replace(/ abierto/g, ""), a = new Set([...t].map(i));
		for (let n of e.children) t.has(n.outerHTML) ? n.classList.add("igual") : n.classList.contains("logo") && a.has(i(n.outerHTML)) && (n.classList.add("igual"), e.dataset.candado = n.querySelector(".abierto") ? "abre" : "cierra");
		if (!window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !n || r === "inicio" || typeof e.animate != "function") return;
		let o = e.getBoundingClientRect().height;
		if (Math.abs(o - n) >= 2) {
			e.style.overflow = "hidden";
			let t = e.animate([{ height: `${n}px` }, { height: `${o}px` }], {
				duration: 460,
				easing: "cubic-bezier(.2,.8,.2,1)"
			});
			t.onfinish = t.oncancel = () => e.style.overflow = "";
		}
	}
	#M(e) {
		let t = (t, n) => e.querySelectorAll(`[data-a="${t}"]`).forEach((e) => e.onclick = () => n(e)), n = e.querySelector("form"), r = {
			login: () => this.#z(),
			registro: () => this.#B(),
			otra: () => this.#q(),
			olvide: () => this.#Y(),
			nueva: () => this.#X()
		}[this.#t];
		n && r && (n.onsubmit = (e) => {
			e.preventDefault(), r();
		}), e.querySelectorAll("[data-pref]").forEach((e) => e.onchange = () => this.#U(e.dataset.pref, e.value)), t("demo", () => this.#V(Me(Ae.email, Ae.password))), t("ir-registro", () => this.#W("registro")), t("ir-login", () => this.#W("login")), t("out", () => this.#H()), t("ver", (t) => this.#I(e, t)), t("prov", (e) => this.#G(e.dataset.p)), t("cuenta", (e) => this.#K(e.dataset.email)), t("otra", () => this.#N("otra", "titulo")), t("olvide", () => this.#J()), t("abrir-enlace", () => this.#N("nueva", "titulo")), t("cancelar", () => this.#F()), t("volver-cuentas", () => this.#F());
	}
	#N(e, t) {
		let n = this.#k(this.#t, e);
		this.#t = e, this.#R(), this.#A(t, n);
	}
	#P() {
		let e = this.shadowRoot;
		if (this.#t === "login") this.#i.email = z(e, ["email"]).email.trim();
		else if (this.#t === "registro") {
			let t = z(e, ["reg-email", "reg-nombre"]);
			this.#i = {
				email: t["reg-email"].trim(),
				nombre: t["reg-nombre"].trim()
			};
		} else this.#t === "olvide" && (this.#i.email = z(e, ["rec-email"])["rec-email"].trim());
	}
	#F() {
		this.#t === "selector" ? (this.#t = this.#a, this.#R(), this.#A({ sel: `[data-a="prov"][data-p="${this.#o}"]` }, "atras")) : this.#t === "otra" ? this.#N("selector", { sel: "[data-a=\"otra\"]" }) : (this.#P(), this.#N("login", { sel: "[data-a=\"olvide\"]" }));
	}
	#I(e, t) {
		let n = e.querySelector(`[data-f="${t.dataset.para}"]`), r = n.type === "password";
		n.type = r ? "text" : "password", t.setAttribute("aria-pressed", String(r));
	}
	#L(e, t) {
		this.#r = Object.fromEntries(e.map((e) => [e.campo, e.mensaje])), this.#n = t, this.#A("error");
	}
	#R() {
		this.#r = {}, this.#n = "";
	}
	#z() {
		let e = this.shadowRoot, t = z(e, ["email", "password"]);
		this.#i.email = t.email.trim();
		let n = De(t);
		if (!n.ok) return this.#L(n.errores, n.resumen);
		let r = Me(t.email, t.password);
		if (!r) return this.#L([{
			campo: "password",
			mensaje: null
		}], m("Email o contraseña incorrectos. Revisa los dos campos o entra con la cuenta demo."));
		this.#V(r);
	}
	#B() {
		let e = z(this.shadowRoot, [
			"reg-email",
			"reg-nombre",
			"reg-password"
		]);
		this.#i = {
			email: e["reg-email"].trim(),
			nombre: e["reg-nombre"].trim()
		};
		let t = Oe({
			email: e["reg-email"],
			nombre: e["reg-nombre"],
			password: e["reg-password"]
		});
		if (!t.ok) return this.#L(t.errores, t.resumen);
		if (je(e["reg-email"])) return this.#L([{
			campo: "reg-email",
			mensaje: m("Usa otro email o vuelve a iniciar sesión con este.")
		}], m("Ese email ya está registrado. Inicia sesión o usa otro email."));
		let n = Ne({
			email: e["reg-email"],
			nombre: e["reg-nombre"],
			password: e["reg-password"]
		});
		this.#V(n, m("Cuenta creada. "));
	}
	#V(e, t = "", r = "") {
		this.#e = e, this.#l = /* @__PURE__ */ new Date(), this.#h && ot(e.id, this.#h), this.#h = null, this.#i = {
			email: "",
			nombre: ""
		}, this.#R(), this.#A("titulo", "sesion"), n(this.shadowRoot, m("{prefijo}Sesión iniciada{via} como {nombre}.", {
			prefijo: t,
			via: r,
			nombre: e.nombre
		})), X(this.#e);
	}
	#H() {
		this.#e = null, this.#l = null, this.#f = null, this.#p = null, this.#h = null, this.#t = "login", this.#R(), this.#A("titulo", "atras"), n(this.shadowRoot, m("Sesión cerrada.")), X(null);
	}
	#U(e, t) {
		let r = u({
			...this.#u,
			[e]: t
		});
		(r.idioma !== this.#u.idioma || r.densidad !== this.#u.densidad) && (this.#u = r, te(r), this.dataset.densidad = r.densidad, e === "idioma" && (f(r.idioma), this.#A({ sel: "#pref-idioma" }, "")), n(this.shadowRoot, e === "idioma" ? m("Idioma: {v}.", { v: s[r.idioma] }) : m("Densidad: {v}.", { v: m(c[r.densidad]) })), Ue(r));
	}
	#W(e) {
		this.#P(), this.#N(e, "titulo");
	}
	#G(e) {
		this.#P(), this.#a = this.#t, this.#o = e, this.#N("selector", "titulo");
	}
	#K(e) {
		let { cuenta: t, nueva: n } = Ie(e);
		this.#V(t, n ? m("Cuenta creada. ") : "", m(" con {p}", { p: a(this.#o).nombre }));
	}
	#q() {
		let e = z(this.shadowRoot, ["prov-email"]);
		this.#i.email = e["prov-email"].trim();
		let t = K({ email: e["prov-email"] }, "prov-email");
		if (!t.ok) return this.#L(t.errores, t.resumen);
		this.#K(e["prov-email"]);
	}
	#J() {
		this.#P(), this.#N("olvide", "titulo");
	}
	#Y() {
		let e = z(this.shadowRoot, ["rec-email"]);
		this.#i.email = e["rec-email"].trim();
		let t = K({ email: e["rec-email"] }, "rec-email");
		if (!t.ok) return this.#L(t.errores, t.resumen);
		this.#s = this.#i.email, this.#N("enlace", "titulo");
	}
	#X() {
		let e = z(this.shadowRoot, ["nueva-password"]), t = ke({ password: e["nueva-password"] });
		if (!t.ok) return this.#L(t.errores, t.resumen);
		Le(this.#s, e["nueva-password"]);
		let r = m("Contraseña cambiada. Inicia sesión con la nueva.");
		this.#i.email = this.#s, this.#c = r, this.#N("login", "titulo"), n(this.shadowRoot, r);
	}
};
customElements.get("ucjc-identidad") || customElements.define("ucjc-identidad", st);
// src/main.js
var ct = {
	nombre: "identidad",
	version: "0.3.3"
};
export { ct as default };
