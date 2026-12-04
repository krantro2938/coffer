import type { Messages } from "../types";

/** Signing up, signing in, recovery and the welcome. */
const messages: Messages = {
  "Your password is the only key. We never see it.":
    "Ihr Passwort ist der einzige Schlüssel. Wir sehen es nie.",
  "Every file, every name, every folder.": "Jede Datei, jeder Name, jeder Ordner.",
  "Too short": "Zu kurz",
  Weak: "Schwach",
  Fair: "Mittel",
  Good: "Gut",
  Strong: "Stark",
  "Welcome back": "Willkommen zurück",
  "Unlock your encrypted drive.": "Entsperren Sie Ihr verschlüsseltes Laufwerk.",
  "Forgot password?": "Passwort vergessen?",
  "Stay unlocked on this device": "Auf diesem Gerät entsperrt bleiben",
  "Only on devices you alone use.": "Nur auf Geräten, die Sie allein nutzen.",
  "Deriving keys…": "Schlüssel werden abgeleitet…",
  "New here?": "Neu hier?",
  "Create a drive": "Laufwerk anlegen",
  "Coffer recovery key\n\nAccount: {email}\nRecovery key: {key}\n\nKeep this somewhere safe and offline. Anyone with this key and your email can reset your password.\n":
    "Coffer-Wiederherstellungsschlüssel\n\nKonto: {email}\nWiederherstellungsschlüssel: {key}\n\nBewahren Sie ihn sicher und offline auf. Wer diesen Schlüssel und Ihre E-Mail-Adresse hat, kann Ihr Passwort zurücksetzen.\n",
  "Last step": "Letzter Schritt",
  "Save your recovery key": "Wiederherstellungsschlüssel speichern",
  "We can't reset your password — we never had it. This key is the only way back into your drive if you forget it.":
    "Wir können Ihr Passwort nicht zurücksetzen — wir hatten es nie. Dieser Schlüssel ist der einzige Weg zurück in Ihr Laufwerk, falls Sie es vergessen.",
  "Recovery key copied": "Wiederherstellungsschlüssel kopiert",
  "Store it in a password manager or print it. It won't be shown again.":
    "Legen Sie ihn in einem Passwortmanager ab oder drucken Sie ihn aus. Er wird nicht noch einmal angezeigt.",
  "I've saved it — open my drive": "Gespeichert — mein Laufwerk öffnen",
  "Just an email and a password. No verification, no tracking.":
    "Nur E-Mail und Passwort. Keine Bestätigung, kein Tracking.",
  "Registration is closed on this server.": "Auf diesem Server ist die Registrierung geschlossen.",
  "Confirm password": "Passwort bestätigen",
  "Generating keys…": "Schlüssel werden erzeugt…",
  "Create drive": "Laufwerk anlegen",
  "Already have one?": "Schon eines vorhanden?",
  "Password reset — all other devices were signed out":
    "Passwort zurückgesetzt — alle anderen Geräte wurden abgemeldet",
  "Reset with recovery key": "Mit Wiederherstellungsschlüssel zurücksetzen",
  "Your recovery key unlocks your master key, which we re-seal with a new password. Your files stay intact.":
    "Ihr Wiederherstellungsschlüssel entsperrt Ihren Hauptschlüssel, den wir mit einem neuen Passwort neu versiegeln. Ihre Dateien bleiben unberührt.",
  "Recovery key": "Wiederherstellungsschlüssel",
  "New password": "Neues Passwort",
  "Re-sealing keys…": "Schlüssel werden neu versiegelt…",
  "Reset password": "Passwort zurücksetzen",
  "Remembered it?": "Wieder eingefallen?",
  "Continue with Google": "Mit Google fortfahren",
  or: "oder",
  "Google sign-in didn't go through. Try again, or use your password.":
    "Die Anmeldung mit Google hat nicht geklappt. Versuchen Sie es erneut oder nutzen Sie Ihr Passwort.",
  "Google confirmed {email}. Now choose the password that encrypts your drive. Google never sees it.":
    "Google hat {email} bestätigt. Wählen Sie jetzt das Passwort, das Ihr Laufwerk verschlüsselt. Google sieht es nie.",
  "Just an email and a password. No tracking.": "Nur E-Mail und Passwort. Kein Tracking.",
  "I've saved it": "Ich habe ihn gespeichert",
  "Check your inbox": "Sehen Sie in Ihrem Postfach nach",
  "We sent a six-digit code to {email}. It works for 10 minutes.":
    "Wir haben einen sechsstelligen Code an {email} geschickt. Er gilt 10 Minuten.",
  "Six-digit code": "Sechsstelliger Code",
  "Confirm email": "E-Mail bestätigen",
  "Send a new code": "Neuen Code senden",
  "Send a new code in {n} s": "Neuen Code senden in {n} s",
  "Use another email": "Andere E-Mail-Adresse verwenden",
  "A new code is on its way": "Ein neuer Code ist unterwegs",
  "Step {n} of {total}": "Schritt {n} von {total}",
  "What will you keep here?": "Was möchten Sie hier aufbewahren?",
  "Pick as many as you like and we'll lay out your first folders. Your answer stays in this browser; we never see it.":
    "Wählen Sie beliebig viele aus, und wir legen Ihre ersten Ordner an. Ihre Antwort bleibt in diesem Browser; wir sehen sie nie.",
  Documents: "Dokumente",
  Photos: "Fotos",
  "Client work": "Kundenarbeit",
  "Passwords and codes": "Passwörter und Codes",
  "Things to send": "Dinge zum Versenden",
  Skip: "Überspringen",
  "Choose my drive": "Mein Laufwerk wählen",
  "Open my drive": "Mein Laufwerk öffnen",
  "Sealed before it left your hands.": "Versiegelt, bevor es Ihre Hände verließ.",
  "Your key was made on this device.": "Ihr Schlüssel wurde auf diesem Gerät erzeugt.",
  "256 random bits. It has never left this browser unsealed.":
    "256 zufällige Bit. Er hat diesen Browser nie unversiegelt verlassen.",
  "Your password seals it.": "Ihr Passwort versiegelt ihn.",
  "Stretched here with Argon2id. We never receive the password.":
    "Hier mit Argon2id gestreckt. Das Passwort erhalten wir nie.",
  "Your recovery key is the only spare.": "Ihr Wiederherstellungsschlüssel ist der einzige Ersatz.",
  "We hold no copy and no back door, so keep it safe.":
    "Wir haben keine Kopie und keine Hintertür, bewahren Sie ihn also gut auf.",
  "This is all we hold of your key:": "Das ist alles, was wir von Ihrem Schlüssel haben:",
  "Setting the combination…": "Die Kombination wird eingestellt…",
  "Your private drive is ready.": "Ihr privates Laufwerk ist bereit.",
  "{size} that only you can read. Not us, not our storage provider, not anyone who gets hold of our disks.":
    "{size}, die nur Sie lesen können. Nicht wir, nicht unser Speicheranbieter, niemand, der an unsere Festplatten kommt.",
  "Space that only you can read. Not us, not our storage provider, not anyone who gets hold of our disks.":
    "Platz, den nur Sie lesen können. Nicht wir, nicht unser Speicheranbieter, niemand, der an unsere Festplatten kommt.",
  "Name encrypted": "Name verschlüsselt",
  Clients: "Kunden",
  "Passwords & codes": "Passwörter & Codes",
  "To share": "Zum Teilen",
  "Your drive is read-only and its links are paused: you can still download and delete, but not add.":
    "Ihr Laufwerk ist schreibgeschützt und seine Links sind pausiert: Herunterladen und Löschen geht weiterhin, Hinzufügen nicht.",
  "Unless you renew, your files are deleted on {date}.":
    "Ohne Verlängerung werden Ihre Dateien am {date} gelöscht.",
  Terms: "Bedingungen",
  Refunds: "Rückerstattung",
  Privacy: "Datenschutz",
  Contact: "Kontakt",
  "By creating a drive you agree to the": "Mit dem Anlegen eines Laufwerks stimmen Sie den",
  terms: "Bedingungen",
  "and the": "und der",
  "privacy policy": "Datenschutzerklärung zu",
  "Your password stays on your device": "Ihr Passwort bleibt auf Ihrem Gerät",
  "It unlocks the key that protects your files":
    "Es öffnet den Schlüssel, der Ihre Dateien schützt",
  "Our server only stores what it can't read":
    "Unser Server speichert nur, was er nicht lesen kann",
  "Free, with {size} for your files.": "Kostenlos, mit {size} für Ihre Dateien.",
};

export default messages;
