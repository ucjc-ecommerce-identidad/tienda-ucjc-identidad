// ROL: traductor de la interfaz propia de Identidad (español e inglés).
// Qué hace: guarda el idioma activo y devuelve cada texto en ese idioma. La clave es el propio texto en español
//   (así el código se sigue leyendo en español); `{nombre}` marca un hueco que se rellena con `vars`.
//   Si una frase no tiene traducción, sale en español: nunca se queda un hueco vacío en pantalla.
// Qué no hace: no guarda la preferencia (preferencias.js), no emite eventos (eventos.js) ni pinta (vistas.js).
//   No traduce lo que llega de otras piezas (nombres de producto) ni lo que escribe la persona.
// Qué toca: nada fuera de este módulo; el idioma activo vive aquí y lo fija el componente.

let activo = 'es';

export const idioma = () => activo;
export const fijarIdioma = (i) => {
  activo = i === 'en' ? 'en' : 'es';
};

// Locale para fechas e importes.
export const locale = () => (activo === 'en' ? 'en-GB' : 'es-ES');

const EN = {
  // Cabecera y estados
  'Inicia sesión': 'Sign in',
  'Sin sesión': 'Not signed in',
  'Sesión activa': 'Signed in',
  'Tu cuenta': 'Your account',
  'Crear cuenta': 'Create account',
  // Campos y botones
  Email: 'Email',
  Contraseña: 'Password',
  Nombre: 'Name',
  'Email de tu cuenta': 'Your account email',
  'Contraseña nueva': 'New password',
  'Nombre y apellido': 'First and last name',
  'tu@alumno.ucjc.edu': 'you@alumno.ucjc.edu',
  'tu@correo.com': 'you@mail.com',
  'Mostrar contraseña': 'Show password',
  '¿Olvidaste tu contraseña?': 'Forgot your password?',
  'Iniciar sesión': 'Sign in',
  'Entrar con la cuenta demo': 'Use the demo account',
  'o continúa con': 'or continue with',
  'o regístrate con': 'or sign up with',
  '¿No tienes cuenta?': "Don't have an account?",
  '¿Ya tienes cuenta?': 'Already have an account?',
  'Volver a iniciar sesión': 'Back to sign in',
  Registrarme: 'Sign up',
  Cancelar: 'Cancel',
  Continuar: 'Continue',
  'Usar otra cuenta': 'Use another account',
  'Volver a elegir cuenta': 'Back to account list',
  'Elige una cuenta de {p}': 'Choose a {p} account',
  'Usar otra cuenta de {p}': 'Use another {p} account',
  'Esto es una <strong>simulación</strong> y no se conecta con {p}.': 'This is a <strong>simulation</strong> and does not connect to {p}.',
  'Recupera tu contraseña': 'Reset your password',
  'Esto es una <strong>simulación</strong> y no se envía ningún correo.': 'This is a <strong>simulation</strong> and no email is sent.',
  'Enviar enlace': 'Send link',
  'Revisa tu correo': 'Check your email',
  'Esto es una <strong>simulación</strong> y no se ha enviado ningún correo.': 'This is a <strong>simulation</strong> and no email has been sent.',
  'Si <strong>{email}</strong> está registrado, recibirá un enlace para elegir una contraseña nueva.':
    'If <strong>{email}</strong> is registered, it will receive a link to choose a new password.',
  'Abrir el enlace del correo (demo)': 'Open the email link (demo)',
  'Elige una contraseña nueva': 'Choose a new password',
  'Guardar contraseña': 'Save password',
  // Perfil
  'ID de usuario': 'User ID',
  'Inicio de sesión': 'Signed in at',
  Preferencias: 'Preferences',
  Idioma: 'Language',
  Densidad: 'Density',
  Cómoda: 'Comfortable',
  Compacta: 'Compact',
  'Cerrar sesión': 'Sign out',
  Pedidos: 'Orders',
  'Último visto': 'Last viewed',
  'Vistos antes': 'Viewed before',
  Carrito: 'Cart',
  'Pago en curso': 'Checkout in progress',
  '{n} unidad': '{n} item',
  '{n} unidades': '{n} items',
  '{n} pedido': '{n} order',
  '{n} pedidos': '{n} orders',
  '{n} uds · {importe}': '{n} items · {importe}',
  'Para completar tu pedido ({uds} · {importe}) inicia sesión.': 'To complete your order ({uds} · {importe}), sign in.',
  'Tienes {uds} en el carrito: inicia sesión para comprar.': 'You have {uds} in your cart: sign in to buy.',
  // Anuncios (región viva)
  'Pago en curso: {resumen}.': 'Checkout in progress: {resumen}.',
  'Para completar tu pedido, inicia sesión.': 'To complete your order, sign in.',
  '{prefijo}Sesión iniciada{via} como {nombre}.': '{prefijo}Signed in{via} as {nombre}.',
  'Cuenta creada. ': 'Account created. ',
  ' con {p}': ' with {p}',
  'Sesión cerrada.': 'Signed out.',
  'Idioma: {v}.': 'Language: {v}.',
  'Densidad: {v}.': 'Density: {v}.',
  'Contraseña cambiada. Inicia sesión con la nueva.': 'Password changed. Sign in with the new one.',
  // Errores de cuenta
  'Email o contraseña incorrectos. Revisa los dos campos o entra con la cuenta demo.':
    'Wrong email or password. Check both fields or use the demo account.',
  'Usa otro email o vuelve a iniciar sesión con este.': 'Use another email or sign in with this one.',
  'Ese email ya está registrado. Inicia sesión o usa otro email.': 'That email is already registered. Sign in or use another email.',
  // Validador
  'Ejemplo: nombre@alumno.ucjc.edu': 'Example: name@alumno.ucjc.edu',
  'Escribe tu email. {pista}': 'Enter your email. {pista}',
  'Al email le falta la @ o el dominio. {pista}': 'The email is missing the @ or the domain. {pista}',
  'Escribe tu contraseña.': 'Enter your password.',
  'tu email': 'your email',
  'tu contraseña': 'your password',
  email: 'email',
  nombre: 'name',
  contraseña: 'password',
  'Escribe {faltan} para entrar.': 'Enter {faltan} to sign in.',
  'El email no tiene un formato válido. {pista}': 'The email format is not valid. {pista}',
  'Escribe tu nombre para que la tienda sepa cómo llamarte.': 'Enter your name so the shop knows what to call you.',
  'Elige una contraseña.': 'Choose a password.',
  'Rellena {faltan}.': 'Fill in {faltan}.',
  'Escribe tu email para continuar.': 'Enter your email to continue.',
  'Elige una contraseña nueva.': 'Choose a new password.',
  'Elige una contraseña nueva para continuar.': 'Choose a new password to continue.',
  ' y ': ' and ',
};

// Texto en el idioma activo, con los huecos rellenos.
export function t(clave, vars = {}) {
  const base = activo === 'en' ? (EN[clave] ?? clave) : clave;
  return base.replace(/\{(\w+)\}/g, (hueco, k) => (k in vars ? String(vars[k]) : hueco));
}

// Une una lista: ["a"] -> "a"; ["a","b","c"] -> "a, b y c" (o "a, b and c").
export const unir = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')}${t(' y ')}${xs.at(-1)}`);

// Solo para los tests: lista de frases traducidas.
export const FRASES_EN = Object.freeze({ ...EN });
