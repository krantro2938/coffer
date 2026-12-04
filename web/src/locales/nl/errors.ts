import type { Messages } from "../types";

/** Errors, including the ones the server sends (keyed by its English text). */
const messages: Messages = {
  "Decryption failed — wrong key or tampered data":
    "Ontsleutelen mislukt — verkeerde sleutel of gemanipuleerde gegevens",
  "This folder has no files to share yet": "Deze map heeft nog geen bestanden om te delen",
  "This folder has no files to download yet": "Deze map heeft nog geen bestanden om te downloaden",
  "Download of {path} was interrupted": "De download van {path} is onderbroken",
  "Request failed": "Verzoek mislukt",
  "Download failed": "Download mislukt",
  "Unexpected data in download": "Onverwachte gegevens in de download",
  "Download was cut short": "De download is te vroeg afgebroken",
  "Network error — check your connection": "Netwerkfout — controleer je verbinding",
  "Incorrect password": "Onjuist wachtwoord",
  "Not signed in": "Niet ingelogd",
  "That recovery key doesn't look right": "Die herstelsleutel lijkt niet te kloppen",
  "registration is disabled on this server": "Registratie is uitgeschakeld op deze server",
  "please enter a valid email address": "Voer een geldig e-mailadres in",
  "invalid key material": "Ongeldig sleutelmateriaal",
  "an account with this email already exists": "Er bestaat al een account met dit e-mailadres",
  "too many failed attempts, try again in 15 minutes":
    "Te veel mislukte pogingen, probeer het over 15 minuten opnieuw",
  "incorrect email or password": "E-mailadres of wachtwoord onjuist",
  "current password is incorrect": "Het huidige wachtwoord is onjuist",
  "email or recovery key is incorrect": "E-mailadres of herstelsleutel onjuist",
  "password is incorrect": "Het wachtwoord is onjuist",
  "invalid folder name": "Ongeldige mapnaam",
  "cannot move a folder into itself": "Een map kan niet in zichzelf worden geplaatst",
  "invalid upload parameters": "Ongeldige uploadparameters",
  "file exceeds the maximum size": "Het bestand is groter dan de maximale grootte",
  "not enough storage left in your drive": "Er is niet genoeg opslag over in je drive",
  "sign in to upload": "Log in om te uploaden",
  "upload limit reached, try again later": "Uploadlimiet bereikt, probeer het later opnieuw",
  "anonymous drops cannot be stored in a drive":
    "Anonieme deelacties kunnen niet in een drive worden bewaard",
  "file exceeds the maximum size for anonymous drops, sign in for more":
    "Het bestand is groter dan het maximum voor anonieme deelacties; log in voor meer",
  "invalid expiry": "Ongeldige vervaltijd",
  "item already exists": "Het item bestaat al",
  "upload already completed": "De upload is al voltooid",
  "invalid chunk": "Ongeldig blok",
  "chunk has the wrong size": "Het blok heeft de verkeerde grootte",
  "upload is incomplete": "De upload is onvolledig",
  "invalid metadata": "Ongeldige metadata",
  "not found": "Niet gevonden",
  "not signed in": "Niet ingelogd",
  forbidden: "Niet toegestaan",
  "invalid request body": "Ongeldige inhoud van het verzoek",
  "too many attempts, slow down": "Te veel pogingen, doe het rustiger aan",
  "upload is not finished": "De upload is nog niet klaar",
  "invalid short link": "Ongeldige korte link",
  "invalid folder share": "Ongeldige mapdeling",
  "invalid password parameters": "Ongeldige wachtwoordparameters",
  "views must be between 1 and 1000": "Het aantal weergaven moet tussen 1 en 1000 liggen",
  "too many attempts, try again later": "Te veel pogingen, probeer het later opnieuw",
  "this link does not exist, has expired or has been used up":
    "Deze link bestaat niet, is verlopen of is opgebruikt",
  "wrong password or damaged link": "Verkeerd wachtwoord of beschadigde link",
  "download ticket expired, reopen the link":
    "Het downloadticket is verlopen, open de link opnieuw",
  "this file is no longer available": "Dit bestand is niet meer beschikbaar",
  "quick shares cannot be stored in a drive":
    "Snelle deelacties kunnen niet in een drive worden bewaard",
  "too many files for one quick share": "Te veel bestanden voor één snelle deelactie",
  "that is more than a quick share can hold": "Dat is meer dan een snelle deelactie kan bevatten",
  "an active plan is needed to add to your drive":
    "Je hebt een actief abonnement nodig om iets aan je drive toe te voegen",
  "you already have a plan": "Je hebt al een abonnement",
  "this plan is not available": "Dit abonnement is niet beschikbaar",
  "there is no active plan to change": "Er is geen actief abonnement om te wijzigen",
  "you are already on this plan": "Je hebt dit abonnement al",
  "you are storing more than this plan holds": "Je bewaart meer dan dit abonnement aankan",
  "the plan could not be changed, check your payment method":
    "Het abonnement kon niet worden gewijzigd, controleer je betaalmethode",
  "there is no plan to manage yet": "Er is nog geen abonnement om te beheren",
  "the checkout could not be opened, please try again shortly":
    "De betaalpagina kon niet worden geopend, probeer het zo opnieuw",
  "your plan could not be cancelled, so nothing was deleted; try again shortly":
    "Je abonnement kon niet worden opgezegd, dus er is niets verwijderd; probeer het zo opnieuw",
  "confirm your email first": "Bevestig eerst je e-mailadres",
  "that code has expired, request a new one": "Die code is verlopen, vraag een nieuwe aan",
  "that code is not right": "Die code klopt niet",
  "this email is already confirmed": "Dit e-mailadres is al bevestigd",
  "wait a minute before asking for another code":
    "Wacht een minuut voordat je om een nieuwe code vraagt",
  "the code could not be sent, try again shortly":
    "De code kon niet worden verstuurd, probeer het zo opnieuw",
  "this account has been suspended": "Dit account is geblokkeerd",
  "this invitation has expired or was already used": "Deze uitnodiging is verlopen of al gebruikt",
  "this invitation is for a different email address":
    "Deze uitnodiging is voor een ander e-mailadres",
  "too many reports from this network, try again later":
    "Te veel meldingen vanaf dit netwerk, probeer het later opnieuw",
  "please describe the problem in a sentence or two":
    "Beschrijf het probleem in een of twee zinnen",
  "request too large": "Verzoek te groot",
  "internal error": "Interne fout",
  "missing request header": "Verzoekheader ontbreekt",
  "cross-origin request": "Verzoek van een andere herkomst",
  "this upload link does not exist": "Deze uploadlink bestaat niet",
  "this upload link is closed": "Deze uploadlink is gesloten",
  "this upload link is not taking files right now":
    "Deze uploadlink neemt op dit moment geen bestanden aan",
  "this upload link is incomplete or damaged": "Deze uploadlink is onvolledig of beschadigd",
  "this upload link has all the files it asked for":
    "Deze uploadlink heeft alle gevraagde bestanden ontvangen",
  "that is more than this upload link can still take":
    "Dat is meer dan deze uploadlink nog kan aannemen",
  "there is not enough room left for this file": "Er is niet genoeg ruimte over voor dit bestand",
  "open your drive once so the files that came in are filed, then try again":
    "Open je drive één keer zodat de binnengekomen bestanden worden verwerkt, en probeer het dan opnieuw",
  "remove some closed requests before making more":
    "Verwijder enkele gesloten verzoeken voordat je nieuwe maakt",
  "request already exists": "Het verzoek bestaat al",
  "invalid limits": "Ongeldige limieten",
  "use sign out to end this session": "Gebruik Uitloggen om deze sessie te beëindigen",
  "the server is busy, try again shortly": "De server is druk, probeer het zo opnieuw",
  "there is no cancellation to take back": "Er is geen opzegging om terug te draaien",
  "the cancellation could not be taken back, try again under Manage billing":
    "De opzegging kon niet worden teruggedraaid, probeer het via Betaling beheren",
};

export default messages;
