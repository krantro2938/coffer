import { OPERATOR } from "@/lib/contact";
import { Clause, Mail, To } from "./parts";
import type { LegalSet } from "./types";

const nl: LegalSet = {
  updated: (date) => `Laatst bijgewerkt op ${date}`,
  translated: (
    <>
      Dit is een vertaling. Wijkt ze af van de Engelse of Russische tekst, dan gelden die: zet de
      taal op English of Русский om ze te lezen.
    </>
  ),
  footer: (
    <>
      Vragen over een van deze documenten: <Mail />. Zie ook de <To to="/terms">voorwaarden</To>,
      het <To to="/privacy">privacybeleid</To>, de <To to="/dpa">verwerkersovereenkomst</To> en{" "}
      <To to="/security">hoe de versleuteling werkt</To>.
    </>
  ),

  terms: {
    title: "Gebruiksvoorwaarden",
    intro:
      "Dit zijn de voorwaarden voor het gebruik van Coffer: end-to-end versleuteld bestanden delen, uploadlinks en privédrives. Door het te gebruiken ga je ermee akkoord.",
    body: (
      <>
        <Clause title="De dienst">
          <p>
            Coffer wordt beheerd door {OPERATOR}. Je kunt er bestanden en notities mee delen via
            links (een „snelle deling”, zonder account), anderen met uploadlinks om bestanden vragen
            en ze bewaren in een privédrive (met account; bij elk account hoort een gratis drive).
            Alles wordt in je browser versleuteld; zie{" "}
            <To to="/security">hoe de versleuteling werkt</To>.
          </p>
        </Clause>

        <Clause title="Je account, je wachtwoord, je sleutels">
          <p>
            Voor een account heb je een werkend e-mailadres nodig en moet je minstens 18 zijn. Je
            bent verantwoordelijk voor wat er in je account gebeurt en voor het veilig bewaren van
            je wachtwoord en herstelsleutel.
          </p>
          <p>
            <strong>We kunnen je wachtwoord niet resetten en je bestanden niet herstellen.</strong>{" "}
            Je wachtwoord ontgrendelt je sleutels en verlaat nooit je apparaat. Raak je zowel je
            wachtwoord als je herstelsleutel kwijt, dan is wat je bewaarde voorgoed weg, en niemand,
            ook wij niet, kan het terughalen.
          </p>
        </Clause>

        <Clause title="Abonnementen en betaling">
          <p>
            Betaalde abonnementen zijn nog niet te koop: elke drive is voorlopig gratis. Dit deel
            geldt zodra ze dat wel zijn.
          </p>
          <ul>
            <li>
              Een drive is een abonnement, maandelijks of jaarlijks gefactureerd, naar keuze.
              Prijzen en opslaggrootte zie je voordat je betaalt, en prijzen zijn inclusief de
              belastingen die bij het afrekenen worden getoond.
            </li>
            <li>
              Ons bestelproces wordt uitgevoerd door onze online wederverkoper{" "}
              <strong>Paddle.com</strong>, de verkoper (merchant of record) van alle bestellingen.
              Paddle regelt betaling, facturen, belasting en vragen over betalingen.
            </li>
            <li>
              Een abonnement verlengt automatisch elke periode, een maand of een jaar, tot je
              opzegt. Je kunt altijd opzeggen in Instellingen; je drive blijft dan open tot het
              einde van de betaalde periode.
            </li>
            <li>
              Stap je over op een ander abonnement, dan wordt het verschil voor de rest van de
              periode direct verrekend.
            </li>
            <li>
              Wissel je tussen maandelijks en jaarlijks betalen, dan wordt het ongebruikte deel van
              de betaalde periode verrekend met de nieuwe, die direct ingaat. Het bedrag zie je
              voordat je bevestigt.
            </li>
            <li>
              Veranderen we de prijs van je abonnement, dan laten we je dat minstens 7 dagen vooraf
              per e-mail weten. De nieuwe prijs geldt vanaf de eerste verlenging na die melding,
              nooit voor een al betaalde periode, zodat je altijd eerst kunt opzeggen.
            </li>
            <li>
              Sommige accounts worden op uitnodiging geopend, op met ons afgesproken voorwaarden,
              zoals een persoonlijke prijs, een gratis proefperiode of tijdelijk gratis opslag. Die
              voorwaarden gelden in plaats van de vermelde abonnementen.
            </li>
          </ul>
        </Clause>

        <Clause id="refunds" title="Terugbetaling">
          <p>
            Binnen 14 dagen na je eerste betaling kun je herroepen en krijg je die volledig terug:
            schrijf naar <Mail /> of vraag het Paddle rechtstreeks. Dat is de bedenktijd die het
            consumentenrecht je geeft en die Paddle als verkoper op elke bestelling toepast; voor
            een jaarbetaling geldt hetzelfde. Verlengingen en al begonnen periodes worden niet
            terugbetaald, behalve waar de wet je dat recht geeft. Terugbetalingen lopen via Paddle.
          </p>
        </Clause>

        <Clause title="Als een abonnement afloopt">
          <p>
            Loopt je abonnement af, door opzegging of een betaling die niet lukt, dan wordt je drive
            alleen-lezen en werken je links niet meer. Je kunt je bestanden nog downloaden en
            verwijderen. We mailen je als dat gebeurt en nog eens een week voor het einde van een
            respijtperiode van 30 dagen. Daarna worden de bestanden, mappen en links in de drive
            definitief verwijderd. Je account blijft bestaan, en je kunt een abonnement kiezen en
            opnieuw beginnen.
          </p>
        </Clause>

        <Clause title="Snelle delingen">
          <p>
            Snelle delingen zijn gratis, beperkt in grootte en aantal bestanden, en tijdelijk: ze
            worden verwijderd als ze verlopen, op zijn of worden geannuleerd. Vertrouw niet op een
            snelle deling als enige kopie van iets.
          </p>
        </Clause>

        <Clause title="Wat niet mag">
          <p>Je mag Coffer niet gebruiken om op te slaan of te delen:</p>
          <ul>
            <li>
              malware, of iets dat bedoeld is om systemen te beschadigen of binnen te dringen;
            </li>
            <li>phishing, oplichting of andere fraude;</li>
            <li>
              materiaal waarin kinderen seksueel worden uitgebuit, of andere inhoud die illegaal is
              om te bezitten of te verspreiden;
            </li>
            <li>inhoud die het auteursrecht of andere rechten van iemand anders schendt;</li>
            <li>privégegevens van anderen, gedeeld om hen lastig te vallen of te schaden.</li>
          </ul>
          <p>
            Je mag ook niet proberen de dienst te verstoren, de grenzen te omzeilen, hem zonder onze
            toestemming door te verkopen of er spam mee te versturen.
          </p>
        </Clause>

        <Clause title="Meldingen en maatregelen">
          <p>
            We kunnen niet zien wat er is opgeslagen. Wie een link heeft, kan die melden vanaf de
            pagina van de link en ons de sleutel geven, zodat we hem kunnen bekijken. Rechthebbenden
            en autoriteiten kunnen ook schrijven naar <Mail />. Is een melding geloofwaardig, dan
            kunnen we de link weghalen, het bestand verwijderen of het account erachter blokkeren of
            sluiten, zonder waarschuwing als het ernstig is. Denk je dat we het mis hebben, schrijf
            ons dan en we kijken opnieuw.
          </p>
        </Clause>

        <Clause title="Je inhoud">
          <p>
            Wat je opslaat, blijft van jou. Je geeft ons alleen de toestemming die nodig is om het
            versleuteld op te slaan en te verzenden, zoals de dienst vereist.
          </p>
        </Clause>

        <Clause title="Beschikbaarheid en eigen kopieën">
          <p>
            We doen ons best om Coffer beschikbaar en je gegevens intact te houden, maar we beloven
            geen ononderbroken dienst, en geen opslag is immuun voor storingen. Bewaar een eigen
            kopie van alles wat je niet kunt missen.
          </p>
        </Clause>

        <Clause title="Een account sluiten">
          <p>
            Je kunt je account altijd verwijderen in Instellingen; daarmee eindigt je abonnement en
            wordt alles erin definitief verwijderd. We kunnen een account dat deze voorwaarden
            schendt blokkeren of sluiten. Stoppen we helemaal met Coffer, dan krijgen betalende
            klanten minstens 30 dagen om hun bestanden te downloaden en betalen we elke betaalde
            maar niet geleverde periode terug.
          </p>
        </Clause>

        <Clause title="Aansprakelijkheid">
          <p>
            Coffer wordt geleverd zoals het is. Voor zover de wet het toestaat, zijn we niet
            aansprakelijk voor indirecte of gevolgschade, of voor gegevens die verloren gaan doordat
            wachtwoord en herstelsleutel kwijt zijn, en onze totale aansprakelijkheid is beperkt tot
            wat je ons betaalde in de 12 maanden voor de claim. Niets hierin beperkt rechten die de
            wet niet laat beperken, waaronder je rechten als consument.
          </p>
        </Clause>

        <Clause title="Wijzigingen van deze voorwaarden">
          <p>
            We kunnen deze voorwaarden bijwerken. Over een belangrijke wijziging informeren we
            accounthouders minstens 7 dagen voordat ze ingaat per e-mail. Ben je het er niet mee
            eens, dan kun je daarvoor opzeggen.
          </p>
        </Clause>

        <Clause title="Contact">
          <p>
            Coffer wordt beheerd door {OPERATOR}. Voor ondersteuning, privacyverzoeken en meldingen:{" "}
            <Mail />.
          </p>
        </Clause>
      </>
    ),
  },

  privacy: {
    title: "Privacybeleid",
    intro:
      "Coffer is zo gebouwd dat we niet kunnen lezen wat je opslaat of deelt. Deze pagina zegt wat we wel hebben, waarom, waar het staat, wie er verder bij komt en hoe lang het wordt bewaard.",
    body: (
      <>
        <Clause title="Wie verantwoordelijk is">
          <p>
            Coffer wordt beheerd door {OPERATOR}, die verantwoordelijk is voor de persoonsgegevens
            op deze pagina (de verwerkingsverantwoordelijke, in de woorden van de AVG). Schrijf naar{" "}
            <Mail /> voor alles op deze pagina, ook voor de verzoeken onder „Je rechten”.
          </p>
          <p>
            Voor de bestanden die je klanten en anderen je via Coffer sturen, zijn de rollen
            omgekeerd: jij bent verwerkingsverantwoordelijke en wij je verwerker, volgens de{" "}
            <To to="/dpa">verwerkersovereenkomst</To>.
          </p>
        </Clause>

        <Clause title="Wat we niet kunnen zien">
          <p>
            Bestanden, notities, bestands- en mapnamen en de sleutels die ze openen, worden in je
            browser versleuteld voordat ze bij ons aankomen. We bewaren het resultaat, dat
            onleesbaar is zonder je wachtwoord of het geheim in een link. We hebben je wachtwoord
            niet en kunnen het niet resetten, je bestanden niet herstellen en de inhoud aan niemand
            geven, omdat we ze nooit leesbaar hebben.
          </p>
          <p>
            De enige uitzondering is een link die je maakt als „alleen korte link” zonder
            wachtwoord: om zo'n link te laten werken bewaren we de sleutel, dus de inhoud is niet
            end-to-end versleuteld. De app zegt dat als je het kiest.
          </p>
        </Clause>

        <Clause title="Wat we over een account bewaren">
          <ul>
            <li>
              <strong>Je e-mailadres</strong>, om je aan te melden, codes te sturen, je over je
              abonnement te informeren en, tenzij je het uitzet in Instellingen, je te laten weten
              wanneer er bestanden via je links binnenkomen. Als je dat wilt, wordt het getoond op
              de pagina van een uploadlink van jou, zodat de uploader weet wie het vraagt.
            </li>
            <li>
              <strong>Aanmeldgegevens</strong>: een hash die op je apparaat uit je wachtwoord wordt
              afgeleid (nooit het wachtwoord) en je versleutelingssleutels in verzegelde vorm.
            </li>
            <li>
              <strong>Je versleutelde bestanden en mappen</strong>, met hun grootte, aantallen en
              datums. Met de grootte passen we opslaglimieten toe.
            </li>
            <li>
              <strong>Abonnementsgegevens</strong>: welk abonnement je hebt, of het betaald is,
              verlengings- en einddatums, en de klant- en abonnementsreferenties van onze
              betaalprovider. Je kaartnummer krijgen we nooit.
            </li>
            <li>
              <strong>Sessies</strong>: een gehasht token voor elk apparaat waarop je bent
              aangemeld, de naam van de browser en wanneer die voor het laatst werd gebruikt.
            </li>
            <li>
              <strong>Je taal</strong>, zodat e-mails in die taal aankomen.
            </li>
            <li>
              <strong>Als je je aanmeldt met Google</strong>: het e-mailadres dat Google bevestigt
              en Googles kenmerk voor je account. Verder niets uit je Google-account.
            </li>
          </ul>
        </Clause>

        <Clause title="Snelle delingen zonder account">
          <p>
            Een snelle deling heeft geen account nodig. We bewaren de versleutelde bestanden tot de
            vervaldatum die je kiest (hooguit zeven dagen) en verwijderen ze dan. De lijst van je
            delingen staat alleen in je browser, verzegeld met een sleutel die daar blijft, zodat je
            ze kunt annuleren.
          </p>
        </Clause>

        <Clause title="Waar je gegevens staan">
          <p>
            Onze server, de versleutelde bestanden en de back-ups van de accountdatabase staan in
            Rusland, in een datacenter van Timeweb Cloud. Ben je in de Europese Economische Ruimte
            of het Verenigd Koninkrijk, dan betekent dit dat je accountgegevens worden doorgegeven
            aan een land waarvan de Europese Commissie niet heeft vastgesteld dat het een passend
            beschermingsniveau biedt.
          </p>
          <p>
            Je bestanden zijn beschermd waar ze ook staan: ze worden in je browser versleuteld, en
            de server heeft ze, net als iedereen met toegang ertoe, alleen als versleutelde tekst.
            Leesbaar zijn daar alleen de accountgegevens hierboven. E-mails gaan via Resend in de
            Verenigde Staten.
          </p>
        </Clause>

        <Clause title="Netwerkgegevens en logs">
          <p>
            We gebruiken je IP-adres in het geheugen om herhaalde pogingen te beperken
            (aanmeldingen, links openen, uploads, meldingen). De applicatie schrijft het niet naar
            haar database. Onze webserver kan kortlevende technische logs bijhouden voor beveiliging
            en probleemoplossing.
          </p>
        </Clause>

        <Clause title="Bezoeken tellen">
          <p>
            We tellen bezoeken aan onze pagina's en een korte lijst handelingen, zoals het openen
            van een deelvenster, het maken van een uploadlink of een klik op de startpagina, met
            Umami, een tool die we zelf op ons eigen domein draaien. Het zet geen cookies, slaat
            niets op in je browser en wordt met niemand gedeeld.
          </p>
          <p>
            Het krijgt het soort pagina waarop je bent („een link”, „de drive”, „de startpagina”),
            nooit het adres van een link, een bestandsnaam, een sleutel of iets wat je opslaat. Bij
            openbare pagina's krijgt het ook de website die je doorverwees, met het pad. Verder
            krijgt het de taal van je browser en je schermgrootte en, zoals elke server, je IP-adres
            en browsertekenreeks, waaruit het een land, browser, apparaattype en een anoniem
            bezoekkenmerk afleidt dat regelmatig verandert; het adres zelf bewaart het niet. Vanuit
            de beheerconsole en de betaalpagina wordt niets verstuurd, en helemaal niets als je
            browser Do Not Track of Global Privacy Control aangeeft.
          </p>
        </Clause>

        <Clause title="Cookies en browseropslag">
          <p>
            We gebruiken geen advertentiecookies en geen trackers van derden. Alleen wat de app
            nodig heeft om te werken:
          </p>
          <ul>
            <li>
              een sessiecookie zolang je bent aangemeld, en kortlevende cookies tijdens een
              aanmelding met Google;
            </li>
            <li>een cookie die je taal onthoudt;</li>
            <li>
              opslag in je browser voor je thema, je lijst met snelle delingen en, alleen als je
              kiest voor „ontgrendeld blijven op dit apparaat”, je sleutel in een vorm die niet kan
              worden geëxporteerd.
            </li>
          </ul>
        </Clause>

        <Clause title="Meldingen van misbruik">
          <p>
            Meld je een link, dan bewaren we wat je ons vertelt: de reden, je beschrijving, je
            e-mail als je die geeft, en de sleutel van de link als je die stuurt zodat een
            beoordelaar hem kan openen. We gebruiken dit alleen om de melding te beoordelen.
          </p>
        </Clause>

        <Clause title="Wachtlijst voor betaalde abonnementen">
          <p>
            Laat je je e-mail achter bij de prijzen, dan bewaren we die met je taal en het tijdstip,
            om je één e-mail te sturen als de betaalde abonnementen opengaan. Voor niets anders.
            Schrijf ons als je eerder verwijderd wilt worden.
          </p>
        </Clause>

        <Clause title="Wie er verder met je gegevens werkt">
          <ul>
            <li>
              <strong>Timeweb Cloud</strong>, Rusland, levert onze server. Daarop staan de
              accountgegevens hierboven en de versleutelde bestanden, die het alleen als
              versleutelde tekst heeft.
            </li>
            <li>
              <strong>Hetzner Online</strong>, Duitsland: stuurt in een overgangsperiode na onze
              verhuizing verbindingen door die nog op ons vroegere adres binnenkomen. Het bewaart
              geen van je gegevens.
            </li>
            <li>
              <strong>Paddle</strong> verkoopt de abonnementen als verkoper (merchant of record) en
              verwerkt betalingen. Het krijgt je e-mailadres en de betaalgegevens die je in zijn
              formulier invult, en regelt belasting en facturen volgens zijn eigen privacybeleid.
            </li>
            <li>
              <strong>Resend</strong>, Verenigde Staten, bezorgt onze e-mails. Het krijgt je
              e-mailadres en het bericht.
            </li>
            <li>
              <strong>Google</strong>, alleen als je je aanmeldt met Google.
            </li>
          </ul>
          <p>We verkopen geen persoonsgegevens en delen ze niet voor advertenties.</p>
        </Clause>

        <Clause title="Hoe lang we het bewaren">
          <ul>
            <li>
              Accountgegevens: tot je je account verwijdert, wat altijd kan in Instellingen.
              Verwijderen wist je bestanden, mappen, links en abonnement.
            </li>
            <li>
              Een aanmelding waarvan het e-mailadres nooit wordt bevestigd: na een dag verwijderd.
            </li>
            <li>
              De wachtlijst: gewist zodra de e-mail over de betaalde abonnementen is verstuurd.
            </li>
            <li>
              Een drive waarvan het abonnement is afgelopen: 30 dagen alleen-lezen, met twee
              waarschuwingen per e-mail, daarna worden de bestanden, mappen en links verwijderd. Het
              account zelf blijft tot je het verwijdert.
            </li>
            <li>Snelle delingen: tot ze verlopen, op zijn of je ze annuleert.</li>
            <li>
              Back-ups: dagelijkse kopieën van de accountdatabase worden 14 dagen bewaard, dus
              verwijderde accountgegevens kunnen zo lang in een back-up blijven. Verwijderde
              bestanden worden direct uit de opslag gewist.
            </li>
            <li>
              Meldingen van misbruik en wat ermee is gedaan: zolang ze nodig zijn voor herhaald
              misbruik en geschillen.
            </li>
          </ul>
        </Clause>

        <Clause title="Waarom we het mogen gebruiken">
          <p>
            Account- en abonnementsgegevens verwerken we om de dienst te leveren waarvoor je je
            aanmeldde; netwerkgegevens en meldingen om de dienst veilig en rechtmatig te houden, wat
            ons gerechtvaardigd belang is; en factuurgegevens omdat de wet dat vraagt.
          </p>
        </Clause>

        <Clause title="Je rechten">
          <p>
            Je kunt een kopie vragen van de persoonsgegevens die we over je hebben, ze laten
            corrigeren of verwijderen, bezwaar maken tegen het gebruik of vragen het te beperken.
            Schrijf naar <Mail />. Ben je in de Europese Economische Ruimte of het Verenigd
            Koninkrijk, dan kun je ook een klacht indienen bij je toezichthouder. Bedenk dat we
            alleen kunnen geven wat we hebben: je bestanden kunnen we niet voor je ontsleutelen.
          </p>
        </Clause>

        <Clause title="Verzoeken van autoriteiten">
          <p>
            Zijn we wettelijk verplicht gegevens af te staan, dan kunnen we alleen geven wat op deze
            pagina staat: accountgegevens en versleutelde bestanden die we niet kunnen lezen.
          </p>
        </Clause>

        <Clause title="Kinderen">
          <p>
            Accounts zijn voor volwassenen. Coffer is niet bedoeld voor iemand onder de 18, en we
            bewaren niet bewust hun gegevens.
          </p>
        </Clause>

        <Clause title="Wijzigingen">
          <p>
            Veranderen we dit beleid op een belangrijke manier, dan zeggen we dat op deze pagina en,
            aan accounthouders, per e-mail voordat het ingaat.
          </p>
        </Clause>
      </>
    ),
  },

  dpa: {
    title: "Verwerkersovereenkomst",
    intro:
      "Als je via Coffer documenten van je klanten verzamelt, bepaal jij wat er wordt verzameld en waarom, en bewaren wij het voor je. Volgens de AVG ben jij dan verwerkingsverantwoordelijke en wij je verwerker, en de wet vraagt om een overeenkomst tussen ons. Dit is die. Ze geldt automatisch, zonder iets te tekenen.",
    body: (
      <>
        <Clause title="De partijen">
          <p>
            De <strong>verwerkingsverantwoordelijke</strong> ben jij: het bedrijf of de professional
            met een Coffer-account die het gebruikt om persoonsgegevens van anderen te ontvangen, te
            bewaren of te versturen, zoals van klanten, kandidaten of huurders.
          </p>
          <p>
            De <strong>verwerker</strong> is Coffer, beheerd door {OPERATOR}. Schrijf naar <Mail />{" "}
            voor alles in deze overeenkomst.
          </p>
          <p>
            Deze overeenkomst is onderdeel van de <To to="/terms">voorwaarden</To>. Spreken die twee
            elkaar tegen over persoonsgegevens die je via Coffer verwerkt, dan gaat deze
            overeenkomst voor. Heb je een door beide partijen ondertekend exemplaar nodig, schrijf
            ons dan en we sturen er een.
          </p>
        </Clause>

        <Clause title="Wat we verwerken en waarom">
          <ul>
            <li>
              <strong>Onderwerp en doel:</strong> het opslaan en verzenden van de bestanden,
              notities en berichten die jij en de mensen aan wie je links stuurt uploaden, zodat je
              ze kunt ontvangen, bewaren en delen.
            </li>
            <li>
              <strong>Duur:</strong> zolang je een account hebt, en daarna tot verwijdering zoals
              beschreven onder „Als ze eindigt”.
            </li>
            <li>
              <strong>Betrokkenen:</strong> over wie je bestanden gaan, meestal klanten, kandidaten,
              huurders, studenten of personeel, en de mensen die via je links uploaden.
            </li>
            <li>
              <strong>Soorten gegevens:</strong> wat je kiest te verzamelen. Dat kunnen
              identiteitsbewijzen, financiële stukken en, als je ze verzamelt, bijzondere
              categorieën zoals medische gegevens zijn. Welke, kunnen we niet zien, want het is
              versleuteld.
            </li>
          </ul>
        </Clause>

        <Clause title="Wat we wel en niet kunnen lezen">
          <p>
            Bestanden, notities, bestands- en mapnamen, titels van verzoeken en de berichten van
            uploaders worden in de browser versleuteld voordat ze bij ons aankomen, met sleutels die
            wij niet hebben. We kunnen ze niet lezen, en dus ook niet leesbaar gebruiken, openbaren
            of afgeven, wie er ook om vraagt.
          </p>
          <p>
            Wat we wel zien, staat in het <To to="/privacy">privacybeleid</To>: het e-mailadres van
            je account, de grootte en het tijdstip van elke upload, hoe vaak een link wordt geopend,
            en IP-adressen in kortlevende logs. De enige uitzondering op de versleuteling is een
            link die je maakt als „alleen korte link” zonder wachtwoord, waarvan wij de sleutel
            hebben; de app zegt dat als je het kiest.
          </p>
        </Clause>

        <Clause title="Wat we beloven">
          <ul>
            <li>
              We verwerken de gegevens alleen om je Coffer te leveren, volgens je instructies door
              het gebruik, en voor geen eigen doel.
            </li>
            <li>
              Iedereen die voor ons aan Coffer werkt, is gebonden aan geheimhouding. In de praktijk
              kan niemand je inhoud lezen, omdat de sleutels bij jou blijven.
            </li>
            <li>
              We houden de maatregelen op de <To to="/security">beveiligingspagina</To> in stand:
              end-to-end versleuteling, versleuteling tijdens transport, aanmelden zonder je
              wachtwoord te versturen, limieten op pogingen en het verwijderen van verlopen
              gegevens. We verzwakken ze niet zonder het je te zeggen.
            </li>
            <li>
              We helpen je verzoeken te beantwoorden van de mensen over wie je gegevens gaan, voor
              zover we kunnen. Omdat we de inhoud niet kunnen lezen, ben jij degene die de
              documenten van een bepaalde persoon kan vinden, exporteren of verwijderen; wij kunnen
              op verzoek hele items of je account verwijderen.
            </li>
            <li>
              Horen we van een inbreuk op de gegevens die we voor je bewaren, dan melden we dat
              zonder onredelijke vertraging, en in elk geval binnen 48 uur, met wat we weten.
            </li>
            <li>
              We geven je de informatie die je nodig hebt om aan te tonen dat deze overeenkomst
              wordt nageleefd, en beantwoorden redelijke vragen erover. De versleutelingscode is
              open source, zodat jij of een auditor die kan controleren.
            </li>
          </ul>
        </Clause>

        <Clause title="Wie er verder bij betrokken is">
          <p>Je stemt ermee in dat we deze subverwerkers inzetten:</p>
          <ul>
            <li>
              <strong>Timeweb Cloud</strong>, Rusland: levert de server, waarop accountgegevens en
              de versleutelde bestanden staan. De bestanden krijgt het alleen als versleutelde
              tekst.
            </li>
            <li>
              <strong>Hetzner Online</strong>, Duitsland: stuurt in een overgangsperiode na onze
              verhuizing verbindingen door die nog op ons vroegere adres binnenkomen. Het bewaart
              niets.
            </li>
            <li>
              <strong>Resend</strong>, Verenigde Staten: verstuurt onze e-mails, zoals aanmeldcodes
              en het bericht dat er bestanden zijn binnengekomen. Het krijgt je e-mailadres en het
              bericht, nooit je bestanden. Doorgifte berust op de modelcontractbepalingen van de
              Europese Commissie.
            </li>
          </ul>
          <p>
            Voor Rusland bestaat geen adequaatheidsbesluit van de Europese Commissie. Wat daar staat
            van de gegevens die je verzamelt, is versleutelde tekst, met sleutels die wij noch
            Timeweb Cloud hebben; de leesbare accountgegevens blijven beperkt tot wat het
            privacybeleid noemt.
          </p>
          <p>
            We laten je minstens 30 dagen vooraf per e-mail weten voordat we een subverwerker
            toevoegen of vervangen. Heb je bezwaar, dan kun je je account sluiten voordat de
            wijziging ingaat. We binden elke subverwerker aan gegevensbeschermingsvoorwaarden die
            minstens zo streng zijn als deze.
          </p>
        </Clause>

        <Clause title="Als ze eindigt">
          <p>
            Je kunt je bestanden altijd downloaden en verwijderen, of je hele account. Een account
            verwijderen wist de bestanden, mappen en links direct uit de opslag; kopieën van de
            accountdatabase in onze back-ups verlopen binnen 14 dagen. Je bestanden staan nooit
            leesbaar in onze back-ups.
          </p>
        </Clause>

        <Clause title="Jouw kant">
          <p>
            Jij bent verantwoordelijk voor een rechtsgrond voor wat je verzamelt, voor het
            informeren van de betrokkenen en voor het veilig bewaren van je wachtwoord en
            herstelsleutel. Zijn beide kwijt, dan kan niemand, ook wij niet, de gegevens herstellen.
          </p>
        </Clause>
      </>
    ),
  },
};

export default nl;
