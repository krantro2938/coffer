import type { Messages } from "../types";

/** Errors, including the ones the server sends (keyed by its English text). */
const messages: Messages = {
  "Decryption failed — wrong key or tampered data":
    "Entschlüsselung fehlgeschlagen — falscher Schlüssel oder manipulierte Daten",
  "This folder has no files to share yet": "Dieser Ordner enthält noch keine Dateien zum Teilen",
  "This folder has no files to download yet":
    "Dieser Ordner enthält noch keine Dateien zum Herunterladen",
  "Download of {path} was interrupted": "Der Download von {path} wurde unterbrochen",
  "Request failed": "Anfrage fehlgeschlagen",
  "Download failed": "Download fehlgeschlagen",
  "Unexpected data in download": "Unerwartete Daten im Download",
  "Download was cut short": "Der Download wurde vorzeitig abgebrochen",
  "Network error — check your connection": "Netzwerkfehler — prüfen Sie Ihre Verbindung",
  "Incorrect password": "Falsches Passwort",
  "Not signed in": "Nicht angemeldet",
  "That recovery key doesn't look right":
    "Dieser Wiederherstellungsschlüssel sieht nicht richtig aus",
  "registration is disabled on this server": "Auf diesem Server ist die Registrierung deaktiviert",
  "please enter a valid email address": "Bitte geben Sie eine gültige E-Mail-Adresse ein",
  "invalid key material": "Ungültiges Schlüsselmaterial",
  "an account with this email already exists":
    "Es gibt bereits ein Konto mit dieser E-Mail-Adresse",
  "too many failed attempts, try again in 15 minutes":
    "Zu viele Fehlversuche, versuchen Sie es in 15 Minuten erneut",
  "incorrect email or password": "E-Mail oder Passwort falsch",
  "current password is incorrect": "Das aktuelle Passwort ist falsch",
  "email or recovery key is incorrect": "E-Mail oder Wiederherstellungsschlüssel falsch",
  "password is incorrect": "Das Passwort ist falsch",
  "invalid folder name": "Ungültiger Ordnername",
  "cannot move a folder into itself": "Ein Ordner kann nicht in sich selbst verschoben werden",
  "invalid upload parameters": "Ungültige Upload-Parameter",
  "file exceeds the maximum size": "Die Datei überschreitet die maximale Größe",
  "not enough storage left in your drive": "In Ihrem Laufwerk ist nicht mehr genug Platz",
  "sign in to upload": "Melden Sie sich an, um hochzuladen",
  "upload limit reached, try again later": "Upload-Limit erreicht, versuchen Sie es später erneut",
  "anonymous drops cannot be stored in a drive":
    "Anonyme Freigaben können nicht in einem Laufwerk gespeichert werden",
  "file exceeds the maximum size for anonymous drops, sign in for more":
    "Die Datei überschreitet die maximale Größe für anonyme Freigaben; melden Sie sich für mehr an",
  "invalid expiry": "Ungültige Ablaufzeit",
  "item already exists": "Das Element existiert bereits",
  "upload already completed": "Der Upload ist bereits abgeschlossen",
  "invalid chunk": "Ungültiger Block",
  "chunk has the wrong size": "Der Block hat die falsche Größe",
  "upload is incomplete": "Der Upload ist unvollständig",
  "invalid metadata": "Ungültige Metadaten",
  "not found": "Nicht gefunden",
  "not signed in": "Nicht angemeldet",
  forbidden: "Nicht erlaubt",
  "invalid request body": "Ungültiger Anfrageinhalt",
  "too many attempts, slow down": "Zu viele Versuche, bitte langsamer",
  "upload is not finished": "Der Upload ist nicht abgeschlossen",
  "invalid short link": "Ungültiger Kurzlink",
  "invalid folder share": "Ungültige Ordnerfreigabe",
  "invalid password parameters": "Ungültige Passwortparameter",
  "views must be between 1 and 1000": "Die Anzahl der Aufrufe muss zwischen 1 und 1000 liegen",
  "too many attempts, try again later": "Zu viele Versuche, versuchen Sie es später erneut",
  "this link does not exist, has expired or has been used up":
    "Dieser Link existiert nicht, ist abgelaufen oder aufgebraucht",
  "wrong password or damaged link": "Falsches Passwort oder beschädigter Link",
  "download ticket expired, reopen the link":
    "Das Download-Ticket ist abgelaufen, öffnen Sie den Link erneut",
  "this file is no longer available": "Diese Datei ist nicht mehr verfügbar",
  "quick shares cannot be stored in a drive":
    "Schnellfreigaben können nicht in einem Laufwerk gespeichert werden",
  "too many files for one quick share": "Zu viele Dateien für eine Schnellfreigabe",
  "that is more than a quick share can hold": "Das ist mehr, als eine Schnellfreigabe fasst",
  "an active plan is needed to add to your drive":
    "Zum Hinzufügen zu Ihrem Laufwerk ist ein aktiver Tarif nötig",
  "you already have a plan": "Sie haben bereits einen Tarif",
  "this plan is not available": "Dieser Tarif ist nicht verfügbar",
  "there is no active plan to change": "Es gibt keinen aktiven Tarif zum Wechseln",
  "you are already on this plan": "Sie haben diesen Tarif bereits",
  "you are storing more than this plan holds": "Sie speichern mehr, als dieser Tarif fasst",
  "the plan could not be changed, check your payment method":
    "Der Tarif konnte nicht gewechselt werden, prüfen Sie Ihre Zahlungsmethode",
  "there is no plan to manage yet": "Es gibt noch keinen Tarif zu verwalten",
  "the checkout could not be opened, please try again shortly":
    "Die Kasse konnte nicht geöffnet werden, bitte versuchen Sie es gleich noch einmal",
  "your plan could not be cancelled, so nothing was deleted; try again shortly":
    "Ihr Tarif konnte nicht gekündigt werden, daher wurde nichts gelöscht; versuchen Sie es gleich noch einmal",
  "confirm your email first": "Bestätigen Sie zuerst Ihre E-Mail-Adresse",
  "that code has expired, request a new one":
    "Dieser Code ist abgelaufen, fordern Sie einen neuen an",
  "that code is not right": "Dieser Code stimmt nicht",
  "this email is already confirmed": "Diese E-Mail-Adresse ist bereits bestätigt",
  "wait a minute before asking for another code":
    "Warten Sie eine Minute, bevor Sie einen weiteren Code anfordern",
  "the code could not be sent, try again shortly":
    "Der Code konnte nicht gesendet werden, versuchen Sie es gleich noch einmal",
  "this account has been suspended": "Dieses Konto wurde gesperrt",
  "this invitation has expired or was already used":
    "Diese Einladung ist abgelaufen oder wurde bereits verwendet",
  "this invitation is for a different email address":
    "Diese Einladung gilt für eine andere E-Mail-Adresse",
  "too many reports from this network, try again later":
    "Zu viele Meldungen aus diesem Netzwerk, versuchen Sie es später erneut",
  "please describe the problem in a sentence or two":
    "Bitte beschreiben Sie das Problem in ein, zwei Sätzen",
  "request too large": "Anfrage zu groß",
  "internal error": "Interner Fehler",
  "missing request header": "Anfrage-Header fehlt",
  "cross-origin request": "Anfrage von fremder Herkunft",
  "this upload link does not exist": "Diesen Upload-Link gibt es nicht",
  "this upload link is closed": "Dieser Upload-Link ist geschlossen",
  "this upload link is not taking files right now":
    "Dieser Upload-Link nimmt gerade keine Dateien an",
  "this upload link is incomplete or damaged":
    "Dieser Upload-Link ist unvollständig oder beschädigt",
  "this upload link has all the files it asked for":
    "Dieser Upload-Link hat alle angeforderten Dateien erhalten",
  "that is more than this upload link can still take":
    "Das ist mehr, als dieser Upload-Link noch annehmen kann",
  "there is not enough room left for this file": "Für diese Datei ist nicht mehr genug Platz",
  "open your drive once so the files that came in are filed, then try again":
    "Öffnen Sie einmal Ihr Laufwerk, damit die eingegangenen Dateien einsortiert werden, und versuchen Sie es dann erneut",
  "remove some closed requests before making more":
    "Entfernen Sie einige geschlossene Anfragen, bevor Sie neue erstellen",
  "request already exists": "Diese Anfrage existiert bereits",
  "invalid limits": "Ungültige Limits",
  "use sign out to end this session": "Nutzen Sie „Abmelden“, um diese Sitzung zu beenden",
  "the server is busy, try again shortly":
    "Der Server ist ausgelastet, versuchen Sie es gleich noch einmal",
  "there is no cancellation to take back": "Es gibt keine Kündigung zum Zurücknehmen",
  "the cancellation could not be taken back, try again under Manage billing":
    "Die Kündigung konnte nicht zurückgenommen werden, versuchen Sie es unter „Abrechnung verwalten“",
};

export default messages;
