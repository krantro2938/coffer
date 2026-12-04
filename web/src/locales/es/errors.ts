import type { Messages } from "../types";

/** Errors, including the ones the server sends (keyed by its English text). */
const messages: Messages = {
  "Decryption failed — wrong key or tampered data":
    "Descifrado fallido: clave incorrecta o datos manipulados",
  "This folder has no files to share yet": "Esta carpeta aún no tiene archivos para compartir",
  "This folder has no files to download yet": "Esta carpeta aún no tiene archivos para descargar",
  "Download of {path} was interrupted": "La descarga de {path} se interrumpió",
  "Request failed": "La petición falló",
  "Download failed": "La descarga falló",
  "Unexpected data in download": "Datos inesperados en la descarga",
  "Download was cut short": "La descarga se cortó antes de tiempo",
  "Network error — check your connection": "Error de red: comprueba tu conexión",
  "Incorrect password": "Contraseña incorrecta",
  "Not signed in": "No has iniciado sesión",
  "That recovery key doesn't look right": "Esa clave de recuperación no parece correcta",
  "registration is disabled on this server": "El registro está desactivado en este servidor",
  "please enter a valid email address": "Escribe una dirección de correo válida",
  "invalid key material": "Material de claves no válido",
  "an account with this email already exists": "Ya existe una cuenta con este correo",
  "too many failed attempts, try again in 15 minutes":
    "Demasiados intentos fallidos, vuelve a intentarlo en 15 minutos",
  "incorrect email or password": "Correo o contraseña incorrectos",
  "current password is incorrect": "La contraseña actual es incorrecta",
  "email or recovery key is incorrect": "Correo o clave de recuperación incorrectos",
  "password is incorrect": "La contraseña es incorrecta",
  "invalid folder name": "Nombre de carpeta no válido",
  "cannot move a folder into itself": "No se puede mover una carpeta dentro de sí misma",
  "invalid upload parameters": "Parámetros de subida no válidos",
  "file exceeds the maximum size": "El archivo supera el tamaño máximo",
  "not enough storage left in your drive": "No queda suficiente espacio en tu unidad",
  "sign in to upload": "Inicia sesión para subir",
  "upload limit reached, try again later": "Límite de subidas alcanzado, inténtalo más tarde",
  "anonymous drops cannot be stored in a drive":
    "Los envíos anónimos no se pueden guardar en una unidad",
  "file exceeds the maximum size for anonymous drops, sign in for more":
    "El archivo supera el tamaño máximo para envíos anónimos; inicia sesión para más",
  "invalid expiry": "Caducidad no válida",
  "item already exists": "El elemento ya existe",
  "upload already completed": "La subida ya se completó",
  "invalid chunk": "Bloque no válido",
  "chunk has the wrong size": "El bloque tiene un tamaño incorrecto",
  "upload is incomplete": "La subida está incompleta",
  "invalid metadata": "Metadatos no válidos",
  "not found": "No encontrado",
  "not signed in": "No has iniciado sesión",
  forbidden: "No permitido",
  "invalid request body": "Cuerpo de la petición no válido",
  "too many attempts, slow down": "Demasiados intentos, ve más despacio",
  "upload is not finished": "La subida no ha terminado",
  "invalid short link": "Enlace corto no válido",
  "invalid folder share": "Envío de carpeta no válido",
  "invalid password parameters": "Parámetros de contraseña no válidos",
  "views must be between 1 and 1000": "Las vistas deben estar entre 1 y 1000",
  "too many attempts, try again later": "Demasiados intentos, inténtalo más tarde",
  "this link does not exist, has expired or has been used up":
    "Este enlace no existe, ha caducado o se ha agotado",
  "wrong password or damaged link": "Contraseña incorrecta o enlace dañado",
  "download ticket expired, reopen the link":
    "El pase de descarga ha caducado, vuelve a abrir el enlace",
  "this file is no longer available": "Este archivo ya no está disponible",
  "quick shares cannot be stored in a drive":
    "Los envíos rápidos no se pueden guardar en una unidad",
  "too many files for one quick share": "Demasiados archivos para un envío rápido",
  "that is more than a quick share can hold": "Eso es más de lo que admite un envío rápido",
  "an active plan is needed to add to your drive":
    "Hace falta un plan activo para añadir a tu unidad",
  "you already have a plan": "Ya tienes un plan",
  "this plan is not available": "Este plan no está disponible",
  "there is no active plan to change": "No hay ningún plan activo que cambiar",
  "you are already on this plan": "Ya estás en este plan",
  "you are storing more than this plan holds": "Guardas más de lo que admite este plan",
  "the plan could not be changed, check your payment method":
    "No se pudo cambiar el plan, revisa tu método de pago",
  "there is no plan to manage yet": "Todavía no hay ningún plan que gestionar",
  "the checkout could not be opened, please try again shortly":
    "No se pudo abrir el pago, inténtalo de nuevo en un momento",
  "your plan could not be cancelled, so nothing was deleted; try again shortly":
    "No se pudo cancelar tu plan, así que no se eliminó nada; inténtalo de nuevo en un momento",
  "confirm your email first": "Confirma primero tu correo",
  "that code has expired, request a new one": "Ese código ha caducado, pide uno nuevo",
  "that code is not right": "Ese código no es correcto",
  "this email is already confirmed": "Este correo ya está confirmado",
  "wait a minute before asking for another code": "Espera un minuto antes de pedir otro código",
  "the code could not be sent, try again shortly":
    "No se pudo enviar el código, inténtalo de nuevo en un momento",
  "this account has been suspended": "Esta cuenta ha sido suspendida",
  "this invitation has expired or was already used": "Esta invitación ha caducado o ya se usó",
  "this invitation is for a different email address":
    "Esta invitación es para otra dirección de correo",
  "too many reports from this network, try again later":
    "Demasiados avisos desde esta red, inténtalo más tarde",
  "please describe the problem in a sentence or two": "Describe el problema en una o dos frases",
  "request too large": "Petición demasiado grande",
  "internal error": "Error interno",
  "missing request header": "Falta una cabecera en la petición",
  "cross-origin request": "Petición de otro origen",
  "this upload link does not exist": "Este enlace de subida no existe",
  "this upload link is closed": "Este enlace de subida está cerrado",
  "this upload link is not taking files right now":
    "Este enlace de subida no acepta archivos ahora mismo",
  "this upload link is incomplete or damaged": "Este enlace de subida está incompleto o dañado",
  "this upload link has all the files it asked for":
    "Este enlace de subida ya tiene todos los archivos que pedía",
  "that is more than this upload link can still take":
    "Eso es más de lo que este enlace de subida puede aceptar todavía",
  "there is not enough room left for this file": "No queda espacio suficiente para este archivo",
  "open your drive once so the files that came in are filed, then try again":
    "Abre tu unidad una vez para que se archiven los archivos recibidos y vuelve a intentarlo",
  "remove some closed requests before making more":
    "Quita algunas peticiones cerradas antes de crear más",
  "request already exists": "La petición ya existe",
  "invalid limits": "Límites no válidos",
  "use sign out to end this session": "Usa «Cerrar sesión» para terminar esta sesión",
  "the server is busy, try again shortly":
    "El servidor está ocupado, inténtalo de nuevo en un momento",
  "there is no cancellation to take back": "No hay ninguna cancelación que deshacer",
  "the cancellation could not be taken back, try again under Manage billing":
    "No se pudo deshacer la cancelación, inténtalo en Gestionar facturación",
};

export default messages;
