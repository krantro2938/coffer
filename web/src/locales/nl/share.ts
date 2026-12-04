import type { Messages } from "../types";

/** Making links, and the pages that open them. */
const messages: Messages = {
  Expires: "Verloopt",
  Views: "Weergaven",
  "1 hour": "1 uur",
  "For a quick hand-off": "Voor een snelle overdracht",
  "A sensible default": "Een verstandige standaard",
  "7 days": "7 dagen",
  "Enough time for a busy week": "Genoeg tijd voor een drukke week",
  "30 days": "30 dagen",
  "Longer-lived sharing": "Voor langer delen",
  Never: "Nooit",
  "Until you revoke it": "Tot je hem intrekt",
  "Destroyed after the first open": "Vernietigd na de eerste keer openen",
  "5 views": "5 weergaven",
  "A small group": "Een kleine groep",
  "25 views": "25 weergaven",
  "A team or a class": "Een team of een klas",
  Unlimited: "Onbeperkt",
  "Only time limits it": "Alleen de tijd begrenst hem",
  "Require a password": "Wachtwoord vereisen",
  "Link password": "Wachtwoord voor de link",
  "Hide password": "Wachtwoord verbergen",
  "Show password": "Wachtwoord tonen",
  "Mixed into the encryption key. Share it through a different channel than the link.":
    "Wordt in de sleutel gemengd. Deel het via een ander kanaal dan de link.",
  "Short link only": "Alleen korte link",
  Just: "Alleen",
  "— easy to type, no key in the link. The server keeps the key, so this isn't end-to-end encrypted":
    "— makkelijk te typen, geen sleutel in de link. De server bewaart de sleutel, dus dit is niet end-to-end versleuteld",
  " — but your password still is.": " — maar je wachtwoord wel.",
  ". Add a password to keep it private.": ". Voeg een wachtwoord toe om het privé te houden.",
  "Link copied": "Link gekopieerd",
  "Or type this code at /receive": "Of typ deze code in op /receive",
  "Code copied": "Code gekopieerd",
  "Never expires": "Verloopt nooit",
  "Burns after first view": "Wordt vernietigd na de eerste weergave",
  "Password protected": "Met wachtwoord beveiligd",
  "Hide QR": "QR-code verbergen",
  "QR code": "QR-code",
  "Encrypted share": "Versleutelde deelactie",
  "That code doesn't look right": "Die code lijkt niet te kloppen",
  "Codes look like k7m3xq2 followed by the key.":
    "Codes zien eruit als k7m3xq2, gevolgd door de sleutel.",
  "Receive a share": "Iets ontvangen",
  "Type the short code you were given, or paste the full link. Letters are case-insensitive and look-alikes like O/0 are forgiven.":
    "Typ de korte code die je hebt gekregen of plak de hele link. Hoofdletters maken niet uit, en verwisselingen zoals O/0 worden vergeven.",
  "Code or link": "Code of link",
  "Active links": "Actieve links",
  "Every link that can still be opened. Revoking one destroys its wrapped key on the server immediately.":
    "Elke link die nog geopend kan worden. Intrekken vernietigt de ingepakte sleutel op de server meteen.",
  "No active links": "Geen actieve links",
  "Share a file from your drive and it will show up here, until it expires or burns.":
    "Deel een bestand uit je drive en het verschijnt hier, tot het verloopt of wordt vernietigd.",
  "Go to my drive": "Naar mijn drive",
  "That key doesn't look right": "Die sleutel lijkt niet te kloppen",
  "It should be 16 characters, like h4c9-w2pz-8rtf-6mxn.":
    "Hij hoort 16 tekens te hebben, zoals h4c9-w2pz-8rtf-6mxn.",
  "This link needs a password": "Deze link heeft een wachtwoord nodig",
  "Deriving key from password": "Sleutel afleiden uit het wachtwoord",
  Unlocking: "Ontgrendelen",
  Decrypting: "Ontsleutelen",
  "Couldn't decrypt — the link may be damaged":
    "Ontsleutelen mislukt — de link is mogelijk beschadigd",
  "This link is gone": "Deze link is weg",
  "It may have expired, reached its view limit, or been revoked by its owner. There's nothing left to decrypt — that's by design.":
    "Hij is misschien verlopen, heeft zijn weergavelimiet bereikt of is ingetrokken door de eigenaar. Er valt niets meer te ontsleutelen — zo is het bedoeld.",
  "Share something yourself": "Zelf iets delen",
  "Someone sent you something private": "Iemand heeft je iets persoonlijks gestuurd",
  "It will be decrypted right here in your browser. Nothing readable ever touches the server.":
    "Het wordt hier in je browser ontsleuteld. Niets leesbaars raakt ooit de server.",
  "Decryption key": "Sleutel",
  "This link arrived without its key. Ask the sender for it.":
    "Deze link kwam zonder zijn sleutel aan. Vraag de afzender erom.",
  "Password required": "Wachtwoord vereist",
  "Enter the password you were given": "Voer het wachtwoord in dat je hebt gekregen",
  Decrypt: "Ontsleutelen",
  "Some links self-destruct once opened. Save what you need.":
    "Sommige links vernietigen zichzelf na het openen. Bewaar wat je nodig hebt.",
  "Private note": "Privénotitie",
  "link expires {when}": "link verloopt {when}",
  Verified: "Gecontroleerd",
  "Copy text": "Tekst kopiëren",
  "Download as .txt": "Downloaden als .txt",
  "This link has now self-destructed. Save anything you need before closing this page — it can't be opened again.":
    "Deze link heeft zichzelf nu vernietigd. Bewaar wat je nodig hebt voordat je deze pagina sluit — hij kan niet opnieuw worden geopend.",
  "This link can be opened {n} more times.":
    "Deze link kan nog {n} keer worden geopend.|Deze link kan nog {n} keer worden geopend.",
  "{n} files were no longer available":
    "{n} bestand was niet meer beschikbaar|{n} bestanden waren niet meer beschikbaar",
  "Download {name}": "{name} downloaden",
  "Decrypting & zipping": "Ontsleutelen en inpakken",
  "Download all as .zip": "Alles downloaden als .zip",
  "Anyone with the link": "Iedereen met de link",
  "Can view": "Kan bekijken",
  "Open and download what is in the folder": "Openen en downloaden wat in de map staat",
  "Can view and add files": "Kan bekijken en bestanden toevoegen",
  "Also upload into the folder; everyone with the link sees it":
    "Ook uploaden naar de map; iedereen met de link ziet het",
  "{n} files added": "{n} bestand toegevoegd|{n} bestanden toegevoegd",
  "added through this link": "toegevoegd via deze link",
  "Adding {name}…": "{name} toevoegen…",
  "This link lets you add files to the folder. They are encrypted here first, and everyone with the link will see them.":
    "Met deze link kun je bestanden aan de map toevoegen. Ze worden eerst hier versleuteld, en iedereen met de link ziet ze.",
  "The key stays in your browser. It decrypts the share here, and never reaches our server.":
    "De sleutel blijft in je browser. Hij ontsleutelt de share hier en bereikt nooit onze server.",
};

export default messages;
