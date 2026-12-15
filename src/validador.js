// ROL: validador (puro).
// Qué hace: decide si los datos de un formulario son válidos y, si no, qué campo falla y cómo corregirlo.
// Qué no hace: no lee el DOM, no pinta, no mira si la cuenta existe ni la contraseña (eso es de cuentas.js).
// Qué toca: nada. Recibe un objeto y devuelve otro; por eso se puede probar sin navegador.

import { t, unir } from './textos.js';

// Formato mínimo de email: algo@algo.algo, sin espacios.
export const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Los textos salen en el idioma activo (textos.js); por eso son funciones y no constantes.
const pista = () => t('Ejemplo: nombre@alumno.ucjc.edu');
const falta = () => t('Escribe tu email. {pista}', { pista: pista() });
const mal = () => t('Al email le falta la @ o el dominio. {pista}', { pista: pista() });
const formato = () => t('El email no tiene un formato válido. {pista}', { pista: pista() });

// Devuelve { ok, errores:[{campo, mensaje}], resumen }. Los errores salen en el orden en que se ven los campos.
const resultado = (errores, resumen) => ({ ok: errores.length === 0, errores, resumen: errores.length ? resumen : '' });

export function validarLogin({ email = '', password = '' }) {
  const mail = email.trim();
  const errores = [];
  const faltan = [];

  if (!mail) {
    errores.push({ campo: 'email', mensaje: falta() });
    faltan.push(t('tu email'));
  } else if (!EMAIL_OK.test(mail)) {
    errores.push({ campo: 'email', mensaje: mal() });
  }
  if (!password) {
    errores.push({ campo: 'password', mensaje: t('Escribe tu contraseña.') });
    faltan.push(t('tu contraseña'));
  }

  const resumen = faltan.length ? t('Escribe {faltan} para entrar.', { faltan: unir(faltan) }) : formato();
  return resultado(errores, resumen);
}

export function validarRegistro({ email = '', nombre = '', password = '' }) {
  const mail = email.trim();
  const errores = [];
  const faltan = [];

  if (!mail) {
    errores.push({ campo: 'reg-email', mensaje: falta() });
    faltan.push(t('email'));
  } else if (!EMAIL_OK.test(mail)) {
    errores.push({ campo: 'reg-email', mensaje: mal() });
  }
  if (!nombre.trim()) {
    errores.push({ campo: 'reg-nombre', mensaje: t('Escribe tu nombre para que la tienda sepa cómo llamarte.') });
    faltan.push(t('nombre'));
  }
  if (!password) {
    errores.push({ campo: 'reg-password', mensaje: t('Elige una contraseña.') });
    faltan.push(t('contraseña'));
  }

  const resumen = faltan.length ? t('Rellena {faltan}.', { faltan: unir(faltan) }) : formato();
  return resultado(errores, resumen);
}

// Solo el email (recuperar contraseña y «usar otra cuenta» de un proveedor). `campo` es el data-f del campo.
export function validarEmail({ email = '' }, campo) {
  const mail = email.trim();
  if (!mail) return resultado([{ campo, mensaje: falta() }], t('Escribe tu email para continuar.'));
  if (!EMAIL_OK.test(mail)) return resultado([{ campo, mensaje: mal() }], formato());
  return resultado([], '');
}

// Contraseña nueva (recuperación): mismas reglas que el registro, que solo pide que no esté vacía.
export function validarClaveNueva({ password = '' }) {
  return password
    ? resultado([], '')
    : resultado([{ campo: 'nueva-password', mensaje: t('Elige una contraseña nueva.') }], t('Elige una contraseña nueva para continuar.'));
}
