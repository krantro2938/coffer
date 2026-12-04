import type { Messages } from "../types";

/** Making links, and the pages that open them. */
const messages: Messages = {
  Expires: "Läuft ab",
  Views: "Aufrufe",
  "1 hour": "1 Stunde",
  "For a quick hand-off": "Für eine schnelle Übergabe",
  "A sensible default": "Ein sinnvoller Standard",
  "7 days": "7 Tage",
  "Enough time for a busy week": "Genug Zeit für eine volle Woche",
  "30 days": "30 Tage",
  "Longer-lived sharing": "Für längeres Teilen",
  Never: "Nie",
  "Until you revoke it": "Bis Sie ihn widerrufen",
  "Destroyed after the first open": "Nach dem ersten Öffnen zerstört",
  "5 views": "5 Aufrufe",
  "A small group": "Eine kleine Gruppe",
  "25 views": "25 Aufrufe",
  "A team or a class": "Ein Team oder eine Klasse",
  Unlimited: "Unbegrenzt",
  "Only time limits it": "Nur die Zeit begrenzt ihn",
  "Require a password": "Passwort verlangen",
  "Link password": "Link-Passwort",
  "Hide password": "Passwort verbergen",
  "Show password": "Passwort anzeigen",
  "Mixed into the encryption key. Share it through a different channel than the link.":
    "Wird in den Schlüssel gemischt. Teilen Sie es über einen anderen Kanal als den Link.",
  "Short link only": "Nur Kurzlink",
  Just: "Nur",
  "— easy to type, no key in the link. The server keeps the key, so this isn't end-to-end encrypted":
    "— leicht zu tippen, kein Schlüssel im Link. Der Server bewahrt den Schlüssel auf, daher ist das nicht Ende-zu-Ende-verschlüsselt",
  " — but your password still is.": " — Ihr Passwort aber schon.",
  ". Add a password to keep it private.": ". Fügen Sie ein Passwort hinzu, damit es privat bleibt.",
  "Link copied": "Link kopiert",
  "Or type this code at /receive": "Oder diesen Code unter /receive eingeben",
  "Code copied": "Code kopiert",
  "Never expires": "Läuft nie ab",
  "Burns after first view": "Wird nach dem ersten Aufruf vernichtet",
  "Password protected": "Passwortgeschützt",
  "Hide QR": "QR-Code ausblenden",
  "QR code": "QR-Code",
  "Encrypted share": "Verschlüsselte Freigabe",
  "That code doesn't look right": "Dieser Code sieht nicht richtig aus",
  "Codes look like k7m3xq2 followed by the key.":
    "Codes sehen aus wie k7m3xq2, gefolgt vom Schlüssel.",
  "Receive a share": "Freigabe empfangen",
  "Type the short code you were given, or paste the full link. Letters are case-insensitive and look-alikes like O/0 are forgiven.":
    "Geben Sie den Kurzcode ein, den Sie erhalten haben, oder fügen Sie den ganzen Link ein. Groß- und Kleinschreibung ist egal, und Verwechslungen wie O/0 werden verziehen.",
  "Code or link": "Code oder Link",
  "Active links": "Aktive Links",
  "Every link that can still be opened. Revoking one destroys its wrapped key on the server immediately.":
    "Jeder Link, der sich noch öffnen lässt. Ein Widerruf zerstört sofort den verpackten Schlüssel auf dem Server.",
  "No active links": "Keine aktiven Links",
  "Share a file from your drive and it will show up here, until it expires or burns.":
    "Teilen Sie eine Datei aus Ihrem Laufwerk, dann erscheint sie hier, bis sie abläuft oder vernichtet wird.",
  "Go to my drive": "Zu meinem Laufwerk",
  "That key doesn't look right": "Dieser Schlüssel sieht nicht richtig aus",
  "It should be 16 characters, like h4c9-w2pz-8rtf-6mxn.":
    "Er sollte 16 Zeichen haben, etwa h4c9-w2pz-8rtf-6mxn.",
  "This link needs a password": "Dieser Link braucht ein Passwort",
  "Deriving key from password": "Schlüssel wird aus dem Passwort abgeleitet",
  Unlocking: "Wird entsperrt",
  Decrypting: "Wird entschlüsselt",
  "Couldn't decrypt — the link may be damaged":
    "Entschlüsseln fehlgeschlagen — der Link ist möglicherweise beschädigt",
  "This link is gone": "Dieser Link ist weg",
  "It may have expired, reached its view limit, or been revoked by its owner. There's nothing left to decrypt — that's by design.":
    "Er ist vielleicht abgelaufen, hat sein Aufruflimit erreicht oder wurde widerrufen. Es gibt nichts mehr zu entschlüsseln — so ist es gedacht.",
  "Share something yourself": "Selbst etwas teilen",
  "Someone sent you something private": "Jemand hat Ihnen etwas Privates geschickt",
  "It will be decrypted right here in your browser. Nothing readable ever touches the server.":
    "Es wird direkt hier in Ihrem Browser entschlüsselt. Nichts Lesbares berührt je den Server.",
  "Decryption key": "Schlüssel",
  "This link arrived without its key. Ask the sender for it.":
    "Dieser Link kam ohne seinen Schlüssel an. Fragen Sie den Absender danach.",
  "Password required": "Passwort erforderlich",
  "Enter the password you were given": "Geben Sie das Passwort ein, das Sie erhalten haben",
  Decrypt: "Entschlüsseln",
  "Some links self-destruct once opened. Save what you need.":
    "Manche Links zerstören sich nach dem Öffnen selbst. Speichern Sie, was Sie brauchen.",
  "Private note": "Private Notiz",
  "link expires {when}": "Link läuft {when} ab",
  Verified: "Geprüft",
  "Copy text": "Text kopieren",
  "Download as .txt": "Als .txt herunterladen",
  "This link has now self-destructed. Save anything you need before closing this page — it can't be opened again.":
    "Dieser Link hat sich jetzt selbst zerstört. Speichern Sie alles Nötige, bevor Sie die Seite schließen — er lässt sich nicht erneut öffnen.",
  "This link can be opened {n} more times.":
    "Dieser Link kann noch {n} Mal geöffnet werden.|Dieser Link kann noch {n} Mal geöffnet werden.",
  "{n} files were no longer available":
    "{n} Datei war nicht mehr verfügbar|{n} Dateien waren nicht mehr verfügbar",
  "Download {name}": "{name} herunterladen",
  "Decrypting & zipping": "Wird entschlüsselt und gepackt",
  "Download all as .zip": "Alles als .zip herunterladen",
  "Anyone with the link": "Jeder mit dem Link",
  "Can view": "Kann ansehen",
  "Open and download what is in the folder": "Öffnen und herunterladen, was im Ordner liegt",
  "Can view and add files": "Kann ansehen und Dateien hinzufügen",
  "Also upload into the folder; everyone with the link sees it":
    "Auch in den Ordner hochladen; alle mit dem Link sehen es",
  "{n} files added": "{n} Datei hinzugefügt|{n} Dateien hinzugefügt",
  "added through this link": "über diesen Link hinzugefügt",
  "Adding {name}…": "{name} wird hinzugefügt…",
  "This link lets you add files to the folder. They are encrypted here first, and everyone with the link will see them.":
    "Mit diesem Link können Sie Dateien zum Ordner hinzufügen. Sie werden zuerst hier verschlüsselt, und alle mit dem Link sehen sie.",
  "The key stays in your browser. It decrypts the share here, and never reaches our server.":
    "Der Schlüssel bleibt in Ihrem Browser. Er entschlüsselt die Freigabe hier und erreicht nie unseren Server.",
};

export default messages;
