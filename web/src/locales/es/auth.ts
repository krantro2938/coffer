import type { Messages } from "../types";

/** Signing up, signing in, recovery and the welcome. */
const messages: Messages = {
  "Your password is the only key. We never see it.":
    "Tu contraseña es la única clave. Nunca la vemos.",
  "Every file, every name, every folder.": "Cada archivo, cada nombre, cada carpeta.",
  "Too short": "Demasiado corta",
  Weak: "Débil",
  Fair: "Aceptable",
  Good: "Buena",
  Strong: "Fuerte",
  "Welcome back": "Hola de nuevo",
  "Unlock your encrypted drive.": "Desbloquea tu unidad cifrada.",
  "Forgot password?": "¿Has olvidado la contraseña?",
  "Stay unlocked on this device": "Mantener desbloqueada en este dispositivo",
  "Only on devices you alone use.": "Solo en dispositivos que uses únicamente tú.",
  "Deriving keys…": "Derivando claves…",
  "New here?": "¿Es tu primera vez?",
  "Create a drive": "Crea una unidad",
  "Coffer recovery key\n\nAccount: {email}\nRecovery key: {key}\n\nKeep this somewhere safe and offline. Anyone with this key and your email can reset your password.\n":
    "Clave de recuperación de Coffer\n\nCuenta: {email}\nClave de recuperación: {key}\n\nGuárdala en un lugar seguro y sin conexión. Cualquiera que tenga esta clave y tu correo puede restablecer tu contraseña.\n",
  "Last step": "Último paso",
  "Save your recovery key": "Guarda tu clave de recuperación",
  "We can't reset your password — we never had it. This key is the only way back into your drive if you forget it.":
    "No podemos restablecer tu contraseña: nunca la tuvimos. Esta clave es la única forma de volver a tu unidad si la olvidas.",
  "Recovery key copied": "Clave de recuperación copiada",
  "Store it in a password manager or print it. It won't be shown again.":
    "Guárdala en un gestor de contraseñas o imprímela. No se volverá a mostrar.",
  "I've saved it — open my drive": "La he guardado — abrir mi unidad",
  "Just an email and a password. No verification, no tracking.":
    "Solo un correo y una contraseña. Sin verificación, sin rastreo.",
  "Registration is closed on this server.": "El registro está cerrado en este servidor.",
  "Confirm password": "Confirma la contraseña",
  "Generating keys…": "Generando claves…",
  "Create drive": "Crear unidad",
  "Already have one?": "¿Ya tienes una?",
  "Password reset — all other devices were signed out":
    "Contraseña restablecida — se cerró la sesión en los demás dispositivos",
  "Reset with recovery key": "Restablecer con la clave de recuperación",
  "Your recovery key unlocks your master key, which we re-seal with a new password. Your files stay intact.":
    "Tu clave de recuperación abre tu clave maestra, que volvemos a sellar con una contraseña nueva. Tus archivos quedan intactos.",
  "Recovery key": "Clave de recuperación",
  "New password": "Contraseña nueva",
  "Re-sealing keys…": "Volviendo a sellar las claves…",
  "Reset password": "Restablecer contraseña",
  "Remembered it?": "¿La has recordado?",
  "Continue with Google": "Continuar con Google",
  or: "o",
  "Google sign-in didn't go through. Try again, or use your password.":
    "No se pudo iniciar sesión con Google. Inténtalo de nuevo o usa tu contraseña.",
  "Google confirmed {email}. Now choose the password that encrypts your drive. Google never sees it.":
    "Google ha confirmado {email}. Ahora elige la contraseña que cifra tu unidad. Google nunca la ve.",
  "Just an email and a password. No tracking.": "Solo un correo y una contraseña. Sin rastreo.",
  "I've saved it": "La he guardado",
  "Check your inbox": "Revisa tu bandeja de entrada",
  "We sent a six-digit code to {email}. It works for 10 minutes.":
    "Hemos enviado un código de seis dígitos a {email}. Sirve durante 10 minutos.",
  "Six-digit code": "Código de seis dígitos",
  "Confirm email": "Confirmar correo",
  "Send a new code": "Enviar un código nuevo",
  "Send a new code in {n} s": "Enviar un código nuevo en {n} s",
  "Use another email": "Usar otro correo",
  "A new code is on its way": "Va de camino un código nuevo",
  "Step {n} of {total}": "Paso {n} de {total}",
  "What will you keep here?": "¿Qué vas a guardar aquí?",
  "Pick as many as you like and we'll lay out your first folders. Your answer stays in this browser; we never see it.":
    "Elige cuantas quieras y prepararemos tus primeras carpetas. Tu respuesta se queda en este navegador; nunca la vemos.",
  Documents: "Documentos",
  Photos: "Fotos",
  "Client work": "Trabajo de clientes",
  "Passwords and codes": "Contraseñas y códigos",
  "Things to send": "Cosas para enviar",
  Skip: "Omitir",
  "Choose my drive": "Elegir mi unidad",
  "Open my drive": "Abrir mi unidad",
  "Sealed before it left your hands.": "Sellado antes de salir de tus manos.",
  "Your key was made on this device.": "Tu clave se creó en este dispositivo.",
  "256 random bits. It has never left this browser unsealed.":
    "256 bits aleatorios. Nunca ha salido de este navegador sin sellar.",
  "Your password seals it.": "Tu contraseña la sella.",
  "Stretched here with Argon2id. We never receive the password.":
    "Estirada aquí con Argon2id. Nunca recibimos la contraseña.",
  "Your recovery key is the only spare.": "Tu clave de recuperación es el único repuesto.",
  "We hold no copy and no back door, so keep it safe.":
    "No tenemos copia ni puerta trasera, así que guárdala bien.",
  "This is all we hold of your key:": "Esto es todo lo que tenemos de tu clave:",
  "Setting the combination…": "Ajustando la combinación…",
  "Your private drive is ready.": "Tu unidad privada está lista.",
  "{size} that only you can read. Not us, not our storage provider, not anyone who gets hold of our disks.":
    "{size} que solo tú puedes leer. Ni nosotros, ni nuestro proveedor de almacenamiento, ni nadie que se haga con nuestros discos.",
  "Space that only you can read. Not us, not our storage provider, not anyone who gets hold of our disks.":
    "Espacio que solo tú puedes leer. Ni nosotros, ni nuestro proveedor de almacenamiento, ni nadie que se haga con nuestros discos.",
  "Name encrypted": "Nombre cifrado",
  Clients: "Clientes",
  "Passwords & codes": "Contraseñas y códigos",
  "To share": "Para compartir",
  "Your drive is read-only and its links are paused: you can still download and delete, but not add.":
    "Tu unidad es de solo lectura y sus enlaces están en pausa: puedes descargar y eliminar, pero no añadir.",
  "Unless you renew, your files are deleted on {date}.":
    "Si no renuevas, tus archivos se eliminarán el {date}.",
  Terms: "Condiciones",
  Refunds: "Reembolsos",
  Privacy: "Privacidad",
  Contact: "Contacto",
  "By creating a drive you agree to the": "Al crear una unidad aceptas las",
  terms: "condiciones",
  "and the": "y la",
  "privacy policy": "política de privacidad",
  "Your password stays on your device": "Tu contraseña no sale de tu dispositivo",
  "It unlocks the key that protects your files": "Abre la clave que protege tus archivos",
  "Our server only stores what it can't read": "Nuestro servidor solo guarda lo que no puede leer",
  "Free, with {size} for your files.": "Gratis, con {size} para tus archivos.",
};

export default messages;
