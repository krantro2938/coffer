import type { Messages } from "../types";

/** File requests: the owner's list and the page behind an upload link. */
const messages: Messages = {
  "More options": "Más opciones",
  "Fewer options": "Menos opciones",
  "File requests": "Peticiones de archivos",
  "Upload links": "Enlaces de subida",
  "New request": "Nueva petición",
  "Need someone to send you a file? Give them an upload link. They need no account, their files are encrypted in their browser, and only you can open them.":
    "¿Necesitas que alguien te envíe un archivo? Dale un enlace de subida. No necesita cuenta, sus archivos se cifran en su navegador y solo tú puedes abrirlos.",
  "No file requests yet": "Aún no hay peticiones de archivos",
  "Make one and send its link to whoever has the files. What they upload lands in a folder of its own in your drive.":
    "Crea una y envía su enlace a quien tenga los archivos. Lo que suba llegará a una carpeta propia en tu unidad.",
  "Untitled request": "Petición sin título",
  "{n} files received": "{n} archivo recibido|{n} archivos recibidos",
  "of {n}": "de {n}",
  "of {size}": "de {size}",
  "Closed {when}": "Cerrada {when}",
  "Expired {when}": "Caducó {when}",
  "Open folder": "Abrir carpeta",
  "Send me files securely": "Envíame archivos de forma segura",
  "Closed: the link takes no more files": "Cerrada: el enlace ya no acepta archivos",
  "Stop taking files": "Dejar de aceptar archivos",
  "Removed. Its files are still in your drive": "Quitada. Sus archivos siguen en tu unidad",
  "Remove from this list": "Quitar de esta lista",
  "Your upload link is ready": "Tu enlace de subida está listo",
  "Send it to whoever has the files. Anyone with the link can upload; nobody with it can see what was uploaded.":
    "Envíalo a quien tenga los archivos. Cualquiera con el enlace puede subir; nadie puede ver con él lo que se subió.",
  "Request files": "Pedir archivos",
  "Whoever opens the link sees the title and note, then picks files to send you.":
    "Quien abra el enlace verá el título y la nota, y después elegirá archivos para enviarte.",
  "Upload your documents": "Sube tus documentos",
  "Note (optional)": "Nota (opcional)",
  "What you need, and by when": "Qué necesitas y para cuándo",
  "The title and note are encrypted with the link's key. What comes in counts against the space in your drive.":
    "El título y la nota se cifran con la clave del enlace. Lo que llegue cuenta para el espacio de tu unidad.",
  "Taking files": "Acepta archivos",
  "Opening uses up one of this link's views. Save what you need.":
    "Abrirlo gasta una de las vistas de este enlace. Guarda lo que necesites.",
  Full: "Completa",
  Expired: "Caducada",
  Closed: "Cerrada",
  Files: "Archivos",
  "Per file": "Por archivo",
  "In all": "En total",
  "Any number": "Sin límite",
  "Until it expires or you close it": "Hasta que caduque o la cierres",
  "1 file": "1 archivo",
  "A single document": "Un solo documento",
  "10 files": "10 archivos",
  "A small set": "Un conjunto pequeño",
  "100 files": "100 archivos",
  "A whole project": "Un proyecto entero",
  "Server limit": "Límite del servidor",
  "As large as this server takes": "Tan grande como admita este servidor",
  "10 MB": "10 MB",
  "Documents and photos": "Documentos y fotos",
  "100 MB": "100 MB",
  "Scans and recordings": "Escaneos y grabaciones",
  "1 GB": "1 GB",
  "Video and archives": "Vídeo y archivos comprimidos",
  "10 GB": "10 GB",
  "Whatever fits": "Lo que quepa",
  "Bounded by the space in your drive": "Limitado por el espacio de tu unidad",
  "Received files": "Archivos recibidos",
  "from {name}": "de {name}",
  "via file request": "por petición de archivos",
  "Send files securely": "Envía archivos de forma segura",
  "Encrypted in your browser before they leave it. Only the person who gave you this link can open them.":
    "Se cifran en tu navegador antes de salir de él. Solo quien te dio este enlace puede abrirlos.",
  "{n} files delivered": "{n} archivo entregado|{n} archivos entregados",
  "You can close this page. Nothing was kept in this browser.":
    "Puedes cerrar esta página. No se ha guardado nada en este navegador.",
  "Send more": "Enviar más",
  "This link has all the files it asked for.": "Este enlace ya tiene todos los archivos que pedía.",
  "Up to {size} per file": "Hasta {size} por archivo",
  "{n} more files": "{n} archivo más|{n} archivos más",
  "{size} in all": "{size} en total",
  Sent: "Enviado",
  "Remove {name}": "Quitar {name}",
  "Your name (optional)": "Tu nombre (opcional)",
  "A message to go with them (optional)": "Un mensaje que los acompañe (opcional)",
  "Both are encrypted along with the files.": "Ambos se cifran junto con los archivos.",
  "This link takes {n} more files. Remove some.":
    "Este enlace acepta {n} archivo más. Quita alguno.|Este enlace acepta {n} archivos más. Quita alguno.",
  "Encrypting and sending": "Cifrando y enviando",
  "Send {n} files": "Enviar {n} archivo|Enviar {n} archivos",
  "No account needed.": "Sin necesidad de cuenta.",
  "This link closes {when}.": "Este enlace se cierra {when}.",
  "How the encryption works": "Cómo funciona el cifrado",
  "Larger than the {size} this link takes per file":
    "Supera los {size} que este enlace acepta por archivo",
  "This upload link doesn't exist": "Este enlace de subida no existe",
  "Check that you copied all of it, or ask whoever sent it for a new one.":
    "Comprueba que lo copiaste entero o pide uno nuevo a quien te lo envió.",
  "This upload link is closed": "Este enlace de subida está cerrado",
  "It has expired, or the person who made it stopped taking files. Ask them for a new one.":
    "Ha caducado, o quien lo creó dejó de aceptar archivos. Pídele uno nuevo.",
  "This upload link is incomplete": "Este enlace de subida está incompleto",
  "The part after the # is its key, and it is missing or damaged. Copy the whole link and open it again.":
    "La parte que va después del # es su clave, y falta o está dañada. Copia el enlace entero y ábrelo de nuevo.",
  "This page couldn't load": "No se pudo cargar esta página",
  "Check your connection and try again.": "Comprueba tu conexión e inténtalo de nuevo.",
  "About Coffer": "Acerca de Coffer",
  "{n} files were delivered before that.":
    "Antes de eso se entregó {n} archivo.|Antes de eso se entregaron {n} archivos.",
  "Need files from someone yourself?": "¿Necesitas recibir archivos de alguien?",
  "Send your own files the same way. No account needed.":
    "Envía tus propios archivos de la misma forma. No hace falta cuenta.",
  "Your free account has {n} request links open at a time. Close one, or choose a plan for as many as you like.":
    "Tu cuenta gratuita admite {n} enlaces de solicitud abiertos a la vez. Cierra uno o elige un plan para tener todos los que quieras.",
  "Your free account has {n} request links open at a time. Close one to open another.":
    "Tu cuenta gratuita admite {n} enlaces de solicitud abiertos a la vez. Cierra uno para abrir otro.",
  "Show my email on the upload page": "Mostrar mi correo en la página de subida",
  "So they can see the request really comes from you. Turn it off for a link you post in public.":
    "Así ven que la solicitud viene de verdad de ti. Desactívalo para un enlace que publiques en abierto.",
  "From {email}": "De {email}",
  "Address confirmed": "Dirección confirmada",
  "From {email} · address confirmed": "De {email} · dirección confirmada",
  "Encrypted in your browser before they leave it. Only {email} can open them.":
    "Se cifran en tu navegador antes de salir de él. Solo {email} puede abrirlos.",
};

export default messages;
