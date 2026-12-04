import type { Messages } from "../types";

/** Making links, and the pages that open them. */
const messages: Messages = {
  Expires: "Caduca",
  Views: "Vistas",
  "1 hour": "1 hora",
  "For a quick hand-off": "Para una entrega rápida",
  "A sensible default": "Una opción sensata",
  "7 days": "7 días",
  "Enough time for a busy week": "Tiempo de sobra para una semana ajetreada",
  "30 days": "30 días",
  "Longer-lived sharing": "Para compartir durante más tiempo",
  Never: "Nunca",
  "Until you revoke it": "Hasta que lo revoques",
  "Destroyed after the first open": "Se destruye al abrirlo por primera vez",
  "5 views": "5 vistas",
  "A small group": "Un grupo pequeño",
  "25 views": "25 vistas",
  "A team or a class": "Un equipo o una clase",
  Unlimited: "Sin límite",
  "Only time limits it": "Solo lo limita el tiempo",
  "Require a password": "Exigir contraseña",
  "Link password": "Contraseña del enlace",
  "Hide password": "Ocultar contraseña",
  "Show password": "Mostrar contraseña",
  "Mixed into the encryption key. Share it through a different channel than the link.":
    "Se mezcla en la clave de cifrado. Compártela por un canal distinto al del enlace.",
  "Short link only": "Solo enlace corto",
  Just: "Solo",
  "— easy to type, no key in the link. The server keeps the key, so this isn't end-to-end encrypted":
    "— fácil de escribir, sin clave en el enlace. El servidor guarda la clave, así que no está cifrado de extremo a extremo",
  " — but your password still is.": " — pero tu contraseña sí lo está.",
  ". Add a password to keep it private.": ". Añade una contraseña para mantenerlo privado.",
  "Link copied": "Enlace copiado",
  "Or type this code at /receive": "O escribe este código en /receive",
  "Code copied": "Código copiado",
  "Never expires": "No caduca nunca",
  "Burns after first view": "Se destruye tras la primera vista",
  "Password protected": "Protegido con contraseña",
  "Hide QR": "Ocultar QR",
  "QR code": "Código QR",
  "Encrypted share": "Envío cifrado",
  "That code doesn't look right": "Ese código no parece correcto",
  "Codes look like k7m3xq2 followed by the key.":
    "Los códigos tienen la forma k7m3xq2 seguida de la clave.",
  "Receive a share": "Recibir un envío",
  "Type the short code you were given, or paste the full link. Letters are case-insensitive and look-alikes like O/0 are forgiven.":
    "Escribe el código corto que te dieron o pega el enlace completo. No se distingue entre mayúsculas y minúsculas, y se perdonan confusiones como O/0.",
  "Code or link": "Código o enlace",
  "Active links": "Enlaces activos",
  "Every link that can still be opened. Revoking one destroys its wrapped key on the server immediately.":
    "Todos los enlaces que aún se pueden abrir. Revocar uno destruye de inmediato su clave envuelta en el servidor.",
  "No active links": "No hay enlaces activos",
  "Share a file from your drive and it will show up here, until it expires or burns.":
    "Comparte un archivo de tu unidad y aparecerá aquí hasta que caduque o se destruya.",
  "Go to my drive": "Ir a mi unidad",
  "That key doesn't look right": "Esa clave no parece correcta",
  "It should be 16 characters, like h4c9-w2pz-8rtf-6mxn.":
    "Debe tener 16 caracteres, como h4c9-w2pz-8rtf-6mxn.",
  "This link needs a password": "Este enlace necesita una contraseña",
  "Deriving key from password": "Derivando la clave a partir de la contraseña",
  Unlocking: "Desbloqueando",
  Decrypting: "Descifrando",
  "Couldn't decrypt — the link may be damaged":
    "No se pudo descifrar: puede que el enlace esté dañado",
  "This link is gone": "Este enlace ya no existe",
  "It may have expired, reached its view limit, or been revoked by its owner. There's nothing left to decrypt — that's by design.":
    "Puede que haya caducado, alcanzado su límite de vistas o que su dueño lo haya revocado. No queda nada que descifrar: así está pensado.",
  "Share something yourself": "Comparte algo tú",
  "Someone sent you something private": "Alguien te ha enviado algo privado",
  "It will be decrypted right here in your browser. Nothing readable ever touches the server.":
    "Se descifrará aquí mismo, en tu navegador. Nada legible toca nunca el servidor.",
  "Decryption key": "Clave de descifrado",
  "This link arrived without its key. Ask the sender for it.":
    "Este enlace llegó sin su clave. Pídesela a quien te lo envió.",
  "Password required": "Contraseña necesaria",
  "Enter the password you were given": "Escribe la contraseña que te dieron",
  Decrypt: "Descifrar",
  "Some links self-destruct once opened. Save what you need.":
    "Algunos enlaces se autodestruyen al abrirse. Guarda lo que necesites.",
  "Private note": "Nota privada",
  "link expires {when}": "el enlace caduca {when}",
  Verified: "Verificado",
  "Copy text": "Copiar texto",
  "Download as .txt": "Descargar como .txt",
  "This link has now self-destructed. Save anything you need before closing this page — it can't be opened again.":
    "Este enlace acaba de autodestruirse. Guarda lo que necesites antes de cerrar la página: no se puede volver a abrir.",
  "This link can be opened {n} more times.":
    "Este enlace se puede abrir {n} vez más.|Este enlace se puede abrir {n} veces más.",
  "{n} files were no longer available":
    "{n} archivo ya no estaba disponible|{n} archivos ya no estaban disponibles",
  "Download {name}": "Descargar {name}",
  "Decrypting & zipping": "Descifrando y comprimiendo",
  "Download all as .zip": "Descargar todo como .zip",
  "Anyone with the link": "Cualquiera con el enlace",
  "Can view": "Puede ver",
  "Open and download what is in the folder": "Abrir y descargar lo que hay en la carpeta",
  "Can view and add files": "Puede ver y añadir archivos",
  "Also upload into the folder; everyone with the link sees it":
    "También subir a la carpeta; lo ven todos los que tengan el enlace",
  "{n} files added": "{n} archivo añadido|{n} archivos añadidos",
  "added through this link": "añadido mediante este enlace",
  "Adding {name}…": "Añadiendo {name}…",
  "This link lets you add files to the folder. They are encrypted here first, and everyone with the link will see them.":
    "Este enlace te permite añadir archivos a la carpeta. Primero se cifran aquí, y los verán todos los que tengan el enlace.",
  "The key stays in your browser. It decrypts the share here, and never reaches our server.":
    "La clave se queda en tu navegador. Descifra lo compartido aquí y nunca llega a nuestro servidor.",
};

export default messages;
