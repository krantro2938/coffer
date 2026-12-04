import type { Messages } from "../types";

/** The drive, its dialogs and the settings page. */
const messages: Messages = {
  "Larger than {size}": "Ocupa más de {size}",
  "Moved “{name}”": "Se movió «{name}»",
  "Deleted “{name}”": "Se eliminó «{name}»",
  "This item can't be decrypted with your key": "Este elemento no se puede descifrar con tu clave",
  "Search your drive": "Buscar en tu unidad",
  "Clear search": "Borrar búsqueda",
  Name: "Nombre",
  Size: "Tamaño",
  Added: "Añadido",
  "Share folder": "Compartir carpeta",
  "Can't be decrypted": "No se puede descifrar",
  Preview: "Vista previa",
  "Drop to encrypt & upload": "Suelta para cifrar y subir",
  "into {name}": "en {name}",
  "New folder": "Carpeta nueva",
  "Rename folder": "Renombrar carpeta",
  "Delete “{name}”?": "¿Eliminar «{name}»?",
  "The folder, everything inside it and all their share links will be permanently destroyed.":
    "La carpeta, todo lo que contiene y todos sus enlaces se destruirán para siempre.",
  "Delete folder": "Eliminar carpeta",
  "The encrypted file and all of its share links will be permanently destroyed.":
    "El archivo cifrado y todos sus enlaces se destruirán para siempre.",
  "Upload files": "Subir archivos",
  "New note": "Nota nueva",
  "More actions": "Más acciones",
  "{ext} file": "Archivo {ext}",
  Image: "Imagen",
  Video: "Vídeo",
  Audio: "Audio",
  "No matches": "Sin resultados",
  "Names are decrypted locally, so search stays private too.":
    "Los nombres se descifran en local, así que la búsqueda también es privada.",
  "Nothing here yet": "Aún no hay nada",
  "Drag files anywhere on this page, or start with a note. Everything is encrypted before it leaves your device.":
    "Arrastra archivos a cualquier parte de esta página o empieza con una nota. Todo se cifra antes de salir de tu dispositivo.",
  "Write a note": "Escribir una nota",
  "Encrypting {n} files…": "Cifrando {n} archivo…|Cifrando {n} archivos…",
  "Uploads complete": "Subidas completadas",
  Dismiss: "Cerrar",
  "Decrypting {name}…": "Descifrando {name}…",
  "Download ready": "Descarga lista",
  "Download .zip": "Descargar .zip",
  "Download as .zip": "Descargar como .zip",
  "Move to…": "Mover a…",
  "Note updated": "Nota actualizada",
  "Edit note": "Editar nota",
  Edit: "Editar",
  "Some of this note's share links can't be updated, so saving turns them off.":
    "Algunos enlaces de esta nota no se pueden actualizar, así que al guardar se desactivan.",
  "{n} share links could not be carried over and were turned off":
    "{n} enlace no se pudo conservar y se desactivó|{n} enlaces no se pudieron conservar y se desactivaron",
  "Note encrypted and saved": "Nota cifrada y guardada",
  "New private note": "Nota privada nueva",
  Title: "Título",
  "Anything you want to keep private…": "Lo que quieras mantener en privado…",
  "Encrypt & save": "Cifrar y guardar",
  "added {when}": "añadido {when}",
  "Decrypting…": "Descifrando…",
  "Enter a password or turn the option off": "Escribe una contraseña o desactiva la opción",
  "Share file": "Compartir archivo",
  "Shares the folder and its subfolders. The link follows the folder: what you add or remove shows up once your drive has been open in a browser.":
    "Comparte la carpeta con sus subcarpetas. El enlace sigue a la carpeta: lo que añadas o quites aparecerá en cuanto tu unidad se haya abierto en un navegador.",
  "Create link": "Crear enlace",
  "New link": "Enlace nuevo",
  "Link revoked — it can no longer be opened": "Enlace revocado: ya no se puede abrir",
  "no expiry": "sin caducidad",
  "one view": "una vista",
  "{n} / {max} views": "{n} / {max} vistas",
  password: "contraseña",
  "Copy link": "Copiar enlace",
  "Revoke link": "Revocar enlace",
  "Revoke this link?": "¿Revocar este enlace?",
  "Anyone holding it will no longer be able to open it. The file stays in your drive.":
    "Quien lo tenga ya no podrá abrirlo. El archivo sigue en tu unidad.",
  "Member since {date}": "Miembro desde {date}",
  Profile: "Perfil",
  Appearance: "Apariencia",
  "Light by default. Dark and system are one click away.":
    "Claro por defecto. Oscuro y sistema están a un clic.",
  "Detected from your browser; your choice is remembered on this device.":
    "Detectado por tu navegador; tu elección se recuerda en este dispositivo.",
  "Your files aren't re-encrypted — only the key that unlocks them is re-sealed.":
    "Tus archivos no se vuelven a cifrar: solo se vuelve a sellar la clave que los abre.",
  "This device": "Este dispositivo",
  "Locking forgets the key on this device; signing out also ends the session.":
    "Bloquear olvida la clave en este dispositivo; cerrar sesión además termina la sesión.",
  "Lock now": "Bloquear ahora",
  Encryption: "Cifrado",
  "What protects your data.": "Lo que protege tus datos.",
  Content: "Contenido",
  "AES-256-GCM, 4 MB chunks": "AES-256-GCM, bloques de 4 MB",
  "Argon2id · 64 MiB · 3 passes": "Argon2id · 64 MiB · 3 pasadas",
  "Key hierarchy": "Jerarquía de claves",
  "Master key → per-file keys": "Clave maestra → claves por archivo",
  "Names & folders": "Nombres y carpetas",
  "Encrypted with your master key": "Cifrados con tu clave maestra",
  "Danger zone": "Zona de peligro",
  "Password changed — other devices were signed out":
    "Contraseña cambiada — se cerró la sesión en los demás dispositivos",
  "Current password": "Contraseña actual",
  "Confirm new password": "Confirma la contraseña nueva",
  "Update password": "Actualizar contraseña",
  "Your account and all data have been destroyed":
    "Tu cuenta y todos tus datos han sido destruidos",
  "Delete account": "Eliminar cuenta",
  "Permanently destroys every file, note, folder and link.":
    "Destruye para siempre todos los archivos, notas, carpetas y enlaces.",
  "Delete your account?": "¿Eliminar tu cuenta?",
  "This can't be undone. Enter your password to confirm.":
    "Esto no se puede deshacer. Escribe tu contraseña para confirmar.",
  "Permanently delete everything": "Eliminarlo todo para siempre",
  Billing: "Facturación",
  "Signed-in browsers": "Navegadores con sesión iniciada",
  "Everywhere this account is signed in. Signing one out does not affect the others.":
    "Todos los lugares donde esta cuenta tiene la sesión iniciada. Cerrar una no afecta a las demás.",
  "Unknown browser": "Navegador desconocido",
  "This browser": "Este navegador",
  "Signed in {when}": "Sesión iniciada {when}",
  "last active {when}": "última actividad {when}",
  "That browser has been signed out": "Se ha cerrado la sesión en ese navegador",
  "Signed out everywhere else": "Sesión cerrada en todos los demás",
  "Sign out everywhere else": "Cerrar sesión en todos los demás",
  "We keep the browser's name and when it was used, not its IP address.":
    "Guardamos el nombre del navegador y cuándo se usó, no su dirección IP.",
  Email: "Correo",
  "We only ever say how many files arrived. Their names are encrypted, so we can't say which.":
    "Solo decimos cuántos archivos llegaron. Sus nombres están cifrados, así que no podemos decir cuáles.",
  "Email me when someone sends files through my links":
    "Avisarme por correo cuando alguien envíe archivos por mis enlaces",
};

export default messages;
