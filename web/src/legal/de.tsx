import { OPERATOR } from "@/lib/contact";
import { Clause, Mail, To } from "./parts";
import type { LegalSet } from "./types";

const de: LegalSet = {
  updated: (date) => `Zuletzt aktualisiert am ${date}`,
  translated: (
    <>
      Dies ist eine Übersetzung. Weicht sie vom englischen oder russischen Text ab, gelten diese:
      Stellen Sie die Sprache auf English oder Русский, um sie zu lesen.
    </>
  ),
  footer: (
    <>
      Fragen zu diesen Dokumenten: <Mail />. Siehe auch die <To to="/terms">Nutzungsbedingungen</To>
      , die <To to="/privacy">Datenschutzerklärung</To>, den{" "}
      <To to="/dpa">Auftragsverarbeitungsvertrag</To> und{" "}
      <To to="/security">wie die Verschlüsselung funktioniert</To>.
    </>
  ),

  terms: {
    title: "Nutzungsbedingungen",
    intro:
      "Dies sind die Bedingungen für die Nutzung von Coffer: Ende-zu-Ende-verschlüsselte Dateiübertragung, Upload-Links und private Laufwerke. Mit der Nutzung stimmen Sie ihnen zu.",
    body: (
      <>
        <Clause title="Der Dienst">
          <p>
            Coffer wird von {OPERATOR} betrieben. Sie können damit Dateien und Notizen über Links
            teilen („Schnell teilen“, ohne Konto), andere über Upload-Links um Dateien bitten und
            sie in einem privaten Laufwerk aufbewahren (mit Konto; zu jedem Konto gehört ein
            kostenloses Laufwerk). Alles wird in Ihrem Browser verschlüsselt; siehe{" "}
            <To to="/security">wie die Verschlüsselung funktioniert</To>.
          </p>
        </Clause>

        <Clause title="Ihr Konto, Ihr Passwort, Ihre Schlüssel">
          <p>
            Für ein Konto brauchen Sie eine funktionierende E-Mail-Adresse und müssen mindestens 18
            Jahre alt sein. Sie sind verantwortlich für das, was in Ihrem Konto geschieht, und
            dafür, Passwort und Wiederherstellungsschlüssel sicher aufzubewahren.
          </p>
          <p>
            <strong>
              Wir können Ihr Passwort nicht zurücksetzen und Ihre Dateien nicht wiederherstellen.
            </strong>{" "}
            Ihr Passwort entsperrt Ihre Schlüssel und verlässt nie Ihr Gerät. Verlieren Sie Passwort
            und Wiederherstellungsschlüssel, ist das Gespeicherte für immer weg, und niemand, auch
            wir nicht, kann es zurückholen.
          </p>
        </Clause>

        <Clause title="Tarife und Zahlung">
          <p>
            Bezahlte Tarife sind noch nicht im Verkauf: Alle Laufwerke sind vorerst kostenlos.
            Dieser Abschnitt gilt, sobald sie es sind.
          </p>
          <ul>
            <li>
              Ein Laufwerk ist ein Abonnement, nach Ihrer Wahl monatlich oder jährlich abgerechnet.
              Preise und Speichergrößen werden vor der Zahlung angezeigt, und die Preise enthalten
              die an der Kasse ausgewiesenen Steuern.
            </li>
            <li>
              Unser Bestellprozess wird von unserem Online-Wiederverkäufer{" "}
              <strong>Paddle.com</strong> durchgeführt, dem Händler (Merchant of Record) aller
              Bestellungen. Paddle kümmert sich um Zahlung, Rechnungen, Steuern und Fragen zur
              Zahlung.
            </li>
            <li>
              Ein Tarif verlängert sich automatisch jeden Zeitraum, Monat oder Jahr, bis Sie
              kündigen. Sie können jederzeit in den Einstellungen kündigen; Ihr Laufwerk bleibt dann
              bis zum Ende des bezahlten Zeitraums offen.
            </li>
            <li>
              Wechseln Sie den Tarif, wird die Differenz für den Rest des Zeitraums sofort berechnet
              oder gutgeschrieben.
            </li>
            <li>
              Wechseln Sie zwischen monatlicher und jährlicher Abrechnung, wird der ungenutzte Teil
              des bezahlten Zeitraums auf den neuen angerechnet, der sofort beginnt. Der Betrag wird
              vor der Bestätigung angezeigt.
            </li>
            <li>
              Ändern wir den Preis Ihres Tarifs, teilen wir Ihnen das mindestens 7 Tage vorher per
              E-Mail mit. Der neue Preis gilt ab der ersten Verlängerung nach dieser Mitteilung, nie
              für einen bereits bezahlten Zeitraum, sodass Sie immer vorher kündigen können.
            </li>
            <li>
              Manche Konten werden auf Einladung zu mit uns vereinbarten Bedingungen eröffnet, etwa
              mit einem persönlichen Preis, einer kostenlosen Testphase oder zeitweise kostenlosem
              Speicher. Diese Bedingungen gelten anstelle der aufgeführten Tarife.
            </li>
          </ul>
        </Clause>

        <Clause id="refunds" title="Erstattungen">
          <p>
            Innerhalb von 14 Tagen nach Ihrer ersten Zahlung können Sie widerrufen und erhalten sie
            vollständig zurück: Schreiben Sie an <Mail /> oder wenden Sie sich direkt an Paddle. Das
            ist die Widerrufsfrist, die Ihnen das Verbraucherrecht gibt und die Paddle als Verkäufer
            auf jede Bestellung anwendet; sie gilt für eine Jahreszahlung genauso. Verlängerungen
            und bereits begonnene Zeiträume werden nicht erstattet, außer wenn das Gesetz Ihnen
            dieses Recht gibt. Erstattungen erfolgen über Paddle.
          </p>
        </Clause>

        <Clause title="Wenn ein Tarif endet">
          <p>
            Endet Ihr Tarif, durch Kündigung oder eine fehlgeschlagene Zahlung, wird Ihr Laufwerk
            schreibgeschützt und Ihre Links funktionieren nicht mehr. Sie können Ihre Dateien
            weiterhin herunterladen und löschen. Wir schreiben Ihnen, wenn das geschieht, und noch
            einmal eine Woche vor Ende einer 30-tägigen Kulanzfrist. Danach werden Dateien, Ordner
            und Links im Laufwerk endgültig gelöscht. Ihr Konto bleibt bestehen, und Sie können
            einen Tarif wählen und neu beginnen.
          </p>
        </Clause>

        <Clause title="Schnell teilen">
          <p>
            Schnelles Teilen ist kostenlos, in Größe und Dateianzahl begrenzt und vorübergehend: Es
            wird gelöscht, wenn es abläuft, aufgebraucht ist oder abgebrochen wird. Verlassen Sie
            sich nicht darauf als einzige Kopie von etwas.
          </p>
        </Clause>

        <Clause title="Was nicht erlaubt ist">
          <p>Sie dürfen Coffer nicht nutzen, um Folgendes zu speichern oder zu teilen:</p>
          <ul>
            <li>Schadsoftware oder etwas, das Systeme beschädigen oder in sie eindringen soll;</li>
            <li>Phishing, Betrug oder andere Täuschung;</li>
            <li>
              Material, das Kinder sexuell ausbeutet, oder andere Inhalte, deren Besitz oder
              Verbreitung rechtswidrig ist;
            </li>
            <li>Inhalte, die Urheber- oder andere Rechte Dritter verletzen;</li>
            <li>
              private Informationen anderer, geteilt, um sie zu belästigen oder ihnen zu schaden.
            </li>
          </ul>
          <p>
            Sie dürfen außerdem nicht versuchen, den Dienst zu stören, seine Grenzen zu umgehen, ihn
            ohne unsere Zustimmung weiterzuverkaufen oder darüber Spam zu versenden.
          </p>
        </Clause>

        <Clause title="Meldungen und Maßnahmen">
          <p>
            Wir können nicht in das Gespeicherte hineinsehen. Wer einen Link hat, kann ihn auf der
            Seite des Links melden und uns den Schlüssel des Links geben, damit wir ihn prüfen
            können. Rechteinhaber und Behörden können auch an <Mail /> schreiben. Ist eine Meldung
            glaubwürdig, können wir den Link entfernen, die Datei löschen oder das zugehörige Konto
            sperren oder schließen, in schweren Fällen ohne Vorankündigung. Wenn Sie meinen, wir
            hätten falsch entschieden, schreiben Sie uns, und wir sehen es uns noch einmal an.
          </p>
        </Clause>

        <Clause title="Ihre Inhalte">
          <p>
            Was Sie speichern, bleibt Ihres. Sie geben uns nur die Erlaubnis, die nötig ist, um es
            so verschlüsselt zu speichern und zu übertragen, wie der Dienst es erfordert.
          </p>
        </Clause>

        <Clause title="Verfügbarkeit und eigene Kopien">
          <p>
            Wir arbeiten daran, Coffer verfügbar und Ihre Daten intakt zu halten, versprechen aber
            keinen unterbrechungsfreien Betrieb, und kein Speicher ist vor Ausfällen sicher.
            Bewahren Sie eine eigene Kopie von allem auf, dessen Verlust Sie sich nicht leisten
            können.
          </p>
        </Clause>

        <Clause title="Ein Konto schließen">
          <p>
            Sie können Ihr Konto jederzeit in den Einstellungen löschen; damit endet Ihr Tarif und
            alles darin wird endgültig gelöscht. Wir können ein Konto sperren oder schließen, das
            gegen diese Bedingungen verstößt. Stellen wir Coffer ganz ein, geben wir zahlenden
            Kunden mindestens 30 Tage, um ihre Dateien herunterzuladen, und erstatten jeden
            bezahlten, aber nicht erbrachten Zeitraum.
          </p>
        </Clause>

        <Clause title="Haftung">
          <p>
            Coffer wird bereitgestellt, wie es ist. Soweit gesetzlich zulässig, haften wir nicht für
            indirekte oder Folgeschäden oder für Daten, die verloren gehen, weil Passwort und
            Wiederherstellungsschlüssel verloren gingen, und unsere Gesamthaftung ist auf das
            begrenzt, was Sie uns in den 12 Monaten vor dem Anspruch gezahlt haben. Nichts hierin
            beschränkt Rechte, die gesetzlich nicht beschränkt werden können, einschließlich Ihrer
            Rechte als Verbraucher.
          </p>
        </Clause>

        <Clause title="Änderungen dieser Bedingungen">
          <p>
            Wir können diese Bedingungen aktualisieren. Über wesentliche Änderungen informieren wir
            Kontoinhaber mindestens 7 Tage vor Inkrafttreten per E-Mail. Sind Sie nicht
            einverstanden, können Sie vorher kündigen.
          </p>
        </Clause>

        <Clause title="Kontakt">
          <p>
            Coffer wird von {OPERATOR} betrieben. Support, Datenschutzanfragen und Meldungen:{" "}
            <Mail />.
          </p>
        </Clause>
      </>
    ),
  },

  privacy: {
    title: "Datenschutzerklärung",
    intro:
      "Coffer ist so gebaut, dass wir nicht lesen können, was Sie speichern oder teilen. Diese Seite sagt, was wir dennoch haben, warum, wo es liegt, wer sonst damit zu tun hat und wie lange es aufbewahrt wird.",
    body: (
      <>
        <Clause title="Wer verantwortlich ist">
          <p>
            Coffer wird von {OPERATOR} betrieben, der für die auf dieser Seite beschriebenen
            personenbezogenen Daten verantwortlich ist (Verantwortlicher im Sinne der DSGVO).
            Schreiben Sie an <Mail /> zu allem auf dieser Seite, auch zu den Anfragen unter „Ihre
            Rechte“.
          </p>
          <p>
            Bei den Dateien, die Ihre Kunden und andere Ihnen über Coffer schicken, sind die Rollen
            umgekehrt: Sie sind Verantwortlicher und wir Ihr Auftragsverarbeiter, nach dem{" "}
            <To to="/dpa">Auftragsverarbeitungsvertrag</To>.
          </p>
        </Clause>

        <Clause title="Was wir nicht sehen können">
          <p>
            Dateien, Notizen, Datei- und Ordnernamen und die Schlüssel dazu werden in Ihrem Browser
            verschlüsselt, bevor sie uns erreichen. Wir speichern das Ergebnis, das ohne Ihr
            Passwort oder das Geheimnis in einem Link unlesbar ist. Wir haben Ihr Passwort nicht und
            können es weder zurücksetzen noch Ihre Dateien wiederherstellen oder ihren Inhalt
            herausgeben, weil wir sie nie lesbar haben.
          </p>
          <p>
            Die einzige Ausnahme ist ein Link, den Sie als „nur Kurzlink“ ohne Passwort erstellen:
            Damit er funktioniert, bewahren wir seinen Schlüssel auf, sein Inhalt ist also nicht
            Ende-zu-Ende-verschlüsselt. Die App sagt das, wenn Sie es wählen.
          </p>
        </Clause>

        <Clause title="Was wir zu einem Konto speichern">
          <ul>
            <li>
              <strong>Ihre E-Mail-Adresse</strong>, um Sie anzumelden, Codes zu senden, Sie über
              Ihren Tarif zu informieren und, sofern Sie es in den Einstellungen nicht abschalten,
              Ihnen mitzuteilen, wenn Dateien über Ihre Links eintreffen. Wenn Sie möchten, wird sie
              auf der Seite eines Upload-Links angezeigt, damit die hochladende Person weiß, wer
              fragt.
            </li>
            <li>
              <strong>Anmeldedaten</strong>: ein auf Ihrem Gerät aus Ihrem Passwort abgeleiteter
              Hash (nie das Passwort) und Ihre Schlüssel in versiegelter Form.
            </li>
            <li>
              <strong>Ihre verschlüsselten Dateien und Ordner</strong> mit Größen, Anzahl und Daten.
              Über die Größen wenden wir Speichergrenzen an.
            </li>
            <li>
              <strong>Tarifdaten</strong>: welcher Tarif, ob er bezahlt ist, Verlängerungs- und
              Enddaten sowie die Kunden- und Abonnementkennungen unseres Zahlungsanbieters. Ihre
              Kartennummer erhalten wir nie.
            </li>
            <li>
              <strong>Sitzungen</strong>: ein gehashtes Token für jedes Gerät, auf dem Sie
              angemeldet sind, der Name des Browsers und wann er zuletzt genutzt wurde.
            </li>
            <li>
              <strong>Ihre Sprache</strong>, damit E-Mails in dieser Sprache ankommen.
            </li>
            <li>
              <strong>Wenn Sie sich mit Google anmelden</strong>: die von Google bestätigte
              E-Mail-Adresse und Googles Kennung für Ihr Konto. Sonst nichts aus Ihrem Google-Konto.
            </li>
          </ul>
        </Clause>

        <Clause title="Schnell teilen ohne Konto">
          <p>
            Schnelles Teilen braucht kein Konto. Wir speichern die verschlüsselten Dateien bis zum
            gewählten Ablauf (höchstens sieben Tage) und löschen sie dann. Die Liste Ihrer geteilten
            Inhalte liegt nur in Ihrem Browser, versiegelt mit einem Schlüssel, der dort bleibt,
            damit Sie sie abbrechen können.
          </p>
        </Clause>

        <Clause title="Wo Ihre Daten liegen">
          <p>
            Unser Server, die verschlüsselten Dateien und die Sicherungen der Kontodatenbank
            befinden sich in Russland, in einem Rechenzentrum von Timeweb Cloud. Wenn Sie im
            Europäischen Wirtschaftsraum oder im Vereinigten Königreich sind, bedeutet das, dass
            Ihre Kontodaten in ein Land übermittelt werden, dem die Europäische Kommission kein
            angemessenes Datenschutzniveau bescheinigt hat.
          </p>
          <p>
            Ihre Dateien sind geschützt, wo immer sie liegen: Sie werden in Ihrem Browser
            verschlüsselt, und der Server hat sie, wie jeder mit Zugang zu ihm, nur als Chiffretext.
            Lesbar sind dort nur die oben aufgeführten Kontodaten. E-Mails gehen über Resend in den
            USA hinaus.
          </p>
        </Clause>

        <Clause title="Netzwerkdaten und Protokolle">
          <p>
            Wir nutzen Ihre IP-Adresse im Arbeitsspeicher, um wiederholte Versuche zu begrenzen
            (Anmeldungen, Öffnen von Links, Uploads, Meldungen). Die Anwendung schreibt sie nicht in
            ihre Datenbank. Unser Webserver kann kurzlebige technische Protokolle für Sicherheit und
            Fehlersuche führen.
          </p>
        </Clause>

        <Clause title="Besuche zählen">
          <p>
            Wir zählen Besuche unserer Seiten und eine kurze Liste von Aktionen, etwa das Öffnen
            eines Teilen-Dialogs, das Erstellen eines Upload-Links oder einen Klick auf der
            Startseite, mit Umami, einem Werkzeug, das wir selbst auf unserer eigenen Domain
            betreiben. Es setzt keine Cookies, speichert nichts in Ihrem Browser und wird mit
            niemandem geteilt.
          </p>
          <p>
            Es erhält die Art der Seite („ein Link“, „das Laufwerk“, „die Startseite“), nie die
            Adresse eines Links, einen Dateinamen, einen Schlüssel oder etwas Gespeichertes. Bei
            öffentlichen Seiten erhält es außerdem die verweisende Website samt Pfad. Es erhält auch
            die Sprache Ihres Browsers und die Bildschirmgröße und, wie jeder Server, Ihre
            IP-Adresse und Browserkennung, aus denen es Land, Browser, Gerätetyp und eine regelmäßig
            wechselnde anonyme Besuchskennung ableitet; die Adresse selbst speichert es nicht. Aus
            der Admin-Konsole und von der Zahlungsseite wird nichts gesendet, und gar nichts, wenn
            Ihr Browser Do Not Track oder Global Privacy Control meldet.
          </p>
        </Clause>

        <Clause title="Cookies und Browserspeicher">
          <p>
            Wir nutzen keine Werbe-Cookies und keine Tracker Dritter, nur was die App zum
            Funktionieren braucht:
          </p>
          <ul>
            <li>
              ein Sitzungs-Cookie, solange Sie angemeldet sind, und kurzlebige Cookies während einer
              Google-Anmeldung;
            </li>
            <li>ein Cookie, das Ihre Sprache speichert;</li>
            <li>
              Speicher in Ihrem Browser für Ihr Design, Ihre Liste geteilter Inhalte und, nur wenn
              Sie „auf diesem Gerät entsperrt bleiben“ wählen, Ihren Schlüssel in einer nicht
              exportierbaren Form.
            </li>
          </ul>
        </Clause>

        <Clause title="Missbrauchsmeldungen">
          <p>
            Melden Sie einen Link, speichern wir, was Sie uns mitteilen: den Grund, Ihre
            Beschreibung, Ihre E-Mail, falls angegeben, und den Schlüssel des Links, falls Sie ihn
            senden, damit eine prüfende Person ihn öffnen kann. Wir nutzen das nur, um die Meldung
            zu prüfen.
          </p>
        </Clause>

        <Clause title="Warteliste für bezahlte Tarife">
          <p>
            Hinterlassen Sie Ihre E-Mail im Preisbereich, speichern wir sie mit Ihrer Sprache und
            dem Zeitpunkt, um Ihnen eine E-Mail zu schicken, wenn die bezahlten Tarife starten. Für
            nichts anderes. Schreiben Sie uns, wenn Sie früher entfernt werden möchten.
          </p>
        </Clause>

        <Clause title="Wer sonst mit Ihren Daten zu tun hat">
          <ul>
            <li>
              <strong>Timeweb Cloud</strong>, Russland, stellt unseren Server. Er hält die oben
              beschriebenen Kontodaten und speichert die verschlüsselten Dateien, die er nur als
              Chiffretext hat.
            </li>
            <li>
              <strong>Hetzner Online</strong>, Deutschland: leitet für eine Übergangszeit nach
              unserem Umzug Verbindungen weiter, die noch an unserer früheren Adresse ankommen. Es
              speichert keine Ihrer Daten.
            </li>
            <li>
              <strong>Paddle</strong> verkauft die Tarife als Händler (Merchant of Record) und
              wickelt Zahlungen ab. Es erhält Ihre E-Mail-Adresse und die Zahlungsdaten, die Sie in
              sein Formular eingeben, und kümmert sich nach seiner eigenen Datenschutzerklärung um
              Steuern und Rechnungen.
            </li>
            <li>
              <strong>Resend</strong>, USA, stellt unsere E-Mails zu. Es erhält Ihre E-Mail-Adresse
              und die Nachricht.
            </li>
            <li>
              <strong>Google</strong>, nur wenn Sie sich mit Google anmelden.
            </li>
          </ul>
          <p>Wir verkaufen keine personenbezogenen Daten und geben sie nicht für Werbung weiter.</p>
        </Clause>

        <Clause title="Wie lange wir es aufbewahren">
          <ul>
            <li>
              Kontodaten: bis Sie Ihr Konto löschen, was jederzeit in den Einstellungen möglich ist.
              Das Löschen entfernt Ihre Dateien, Ordner, Links und Ihren Tarif.
            </li>
            <li>Eine Registrierung, deren E-Mail nie bestätigt wird: nach einem Tag entfernt.</li>
            <li>
              Die Warteliste: gelöscht, sobald die E-Mail zum Start der bezahlten Tarife versandt
              ist.
            </li>
            <li>
              Ein Laufwerk, dessen Tarif geendet hat: 30 Tage schreibgeschützt, mit zwei Warnungen
              per E-Mail, dann werden Dateien, Ordner und Links gelöscht. Das Konto selbst bleibt,
              bis Sie es löschen.
            </li>
            <li>
              Schnell geteilte Inhalte: bis sie ablaufen, aufgebraucht sind oder Sie sie abbrechen.
            </li>
            <li>
              Sicherungen: tägliche Kopien der Kontodatenbank werden 14 Tage aufbewahrt, gelöschte
              Kontodaten können also so lange in einer Sicherung bleiben. Gelöschte Dateien werden
              sofort aus dem Speicher entfernt.
            </li>
            <li>
              Missbrauchsmeldungen und was daraufhin geschah: solange sie für wiederholten
              Missbrauch und Streitfälle nötig sind.
            </li>
          </ul>
        </Clause>

        <Clause title="Rechtsgrundlagen">
          <p>
            Konto- und Tarifdaten verarbeiten wir, um den Dienst zu erbringen, für den Sie sich
            angemeldet haben; Netzwerkdaten und Missbrauchsmeldungen, um den Dienst sicher und
            rechtmäßig zu halten, was unser berechtigtes Interesse ist; und Abrechnungsdaten, wie es
            das Gesetz verlangt.
          </p>
        </Clause>

        <Clause title="Ihre Rechte">
          <p>
            Sie können eine Kopie der personenbezogenen Daten verlangen, die wir über Sie haben, sie
            berichtigen oder löschen lassen, der Verarbeitung widersprechen oder ihre Einschränkung
            verlangen. Schreiben Sie an <Mail />. Im Europäischen Wirtschaftsraum oder im
            Vereinigten Königreich können Sie sich auch bei Ihrer Datenschutzbehörde beschweren.
            Bedenken Sie, dass wir nur geben können, was wir haben: Ihre Dateien können wir nicht
            für Sie entschlüsseln.
          </p>
        </Clause>

        <Clause title="Anfragen von Behörden">
          <p>
            Sind wir rechtlich verpflichtet, Daten herauszugeben, können wir nur liefern, was auf
            dieser Seite steht: Kontodaten und verschlüsselte Dateien, die wir nicht lesen können.
          </p>
        </Clause>

        <Clause title="Kinder">
          <p>
            Konten sind für Erwachsene. Coffer ist nicht für Personen unter 18 gedacht, und wir
            speichern wissentlich keine Daten von ihnen.
          </p>
        </Clause>

        <Clause title="Änderungen">
          <p>
            Ändern wir diese Erklärung wesentlich, sagen wir es auf dieser Seite und Kontoinhabern
            per E-Mail, bevor die Änderung gilt.
          </p>
        </Clause>
      </>
    ),
  },

  dpa: {
    title: "Auftragsverarbeitungsvertrag",
    intro:
      "Wenn Sie über Coffer Dokumente von Ihren Kunden sammeln, entscheiden Sie, was gesammelt wird und wozu, und wir speichern es für Sie. Nach der DSGVO sind Sie damit Verantwortlicher und wir Ihr Auftragsverarbeiter, und das Gesetz verlangt einen Vertrag zwischen uns. Das ist er. Er gilt automatisch, ohne Unterschrift.",
    body: (
      <>
        <Clause title="Die Parteien">
          <p>
            <strong>Verantwortlicher</strong> sind Sie: das Unternehmen oder die Fachperson mit
            einem Coffer-Konto, die darüber personenbezogene Daten anderer empfängt, aufbewahrt oder
            sendet, etwa von Kunden, Bewerbern oder Mietern.
          </p>
          <p>
            <strong>Auftragsverarbeiter</strong> ist Coffer, betrieben von {OPERATOR}. Schreiben Sie
            an <Mail /> zu allem in diesem Vertrag.
          </p>
          <p>
            Dieser Vertrag ist Teil der <To to="/terms">Nutzungsbedingungen</To>. Widersprechen sich
            beide bei personenbezogenen Daten, die Sie über Coffer verarbeiten, gilt dieser Vertrag.
            Brauchen Sie ein von beiden Seiten unterschriebenes Exemplar, schreiben Sie uns, und wir
            senden eines.
          </p>
        </Clause>

        <Clause title="Was wir verarbeiten und wozu">
          <ul>
            <li>
              <strong>Gegenstand und Zweck:</strong> Speichern und Übertragen der Dateien, Notizen
              und Nachrichten, die Sie und die Personen, denen Sie Links schicken, hochladen, damit
              Sie sie empfangen, aufbewahren und teilen können.
            </li>
            <li>
              <strong>Dauer:</strong> solange Sie ein Konto haben, und danach bis zur Löschung wie
              unter „Wenn er endet“ beschrieben.
            </li>
            <li>
              <strong>Betroffene Personen:</strong> wen Ihre Dateien betreffen, typischerweise
              Kunden, Bewerber, Mieter, Studierende oder Beschäftigte, sowie die Personen, die über
              Ihre Links hochladen.
            </li>
            <li>
              <strong>Datenarten:</strong> was Sie zu sammeln beschließen. Das können
              Ausweisdokumente, Finanzunterlagen und, wenn Sie sie sammeln, besondere Kategorien wie
              Gesundheitsdaten sein. Welche, können wir nicht sehen, weil alles verschlüsselt ist.
            </li>
          </ul>
        </Clause>

        <Clause title="Was wir lesen können und was nicht">
          <p>
            Dateien, Notizen, Datei- und Ordnernamen, Titel von Anfragen und die Nachrichten der
            Hochladenden werden im Browser verschlüsselt, bevor sie uns erreichen, mit Schlüsseln,
            die wir nicht haben. Wir können sie nicht lesen und sie daher auch nicht lesbar nutzen,
            offenlegen oder herausgeben, egal wer fragt.
          </p>
          <p>
            Was wir sehen können, steht in der <To to="/privacy">Datenschutzerklärung</To>: die
            E-Mail-Adresse Ihres Kontos, Größe und Zeitpunkt jedes Uploads, wie oft ein Link
            geöffnet wird, und IP-Adressen in kurzlebigen Protokollen. Die einzige Ausnahme von der
            Verschlüsselung ist ein Link, den Sie als „nur Kurzlink“ ohne Passwort erstellen und
            dessen Schlüssel wir halten; die App sagt das, wenn Sie es wählen.
          </p>
        </Clause>

        <Clause title="Was wir zusagen">
          <ul>
            <li>
              Wir verarbeiten die Daten nur, um Ihnen Coffer bereitzustellen, nach Ihrer Weisung
              durch die Nutzung, und zu keinem eigenen Zweck.
            </li>
            <li>
              Alle, die für uns an Coffer arbeiten, sind zur Vertraulichkeit verpflichtet. Praktisch
              kann niemand Ihre Inhalte lesen, weil die Schlüssel bei Ihnen bleiben.
            </li>
            <li>
              Wir halten die auf der <To to="/security">Sicherheitsseite</To> beschriebenen
              Maßnahmen aufrecht: Ende-zu-Ende-Verschlüsselung, Verschlüsselung bei der Übertragung,
              eine Anmeldung, die Ihr Passwort nie sendet, Ratenbegrenzung und das Löschen
              abgelaufener Daten. Wir schwächen sie nicht, ohne es Ihnen zu sagen.
            </li>
            <li>
              Wir helfen Ihnen, Anfragen der betroffenen Personen zu beantworten, so weit wir
              können. Da wir den Inhalt nicht lesen können, sind Sie es, der die Dokumente einer
              bestimmten Person finden, exportieren oder löschen kann; wir können auf Anfrage ganze
              Einträge oder Ihr Konto löschen.
            </li>
            <li>
              Erfahren wir von einer Verletzung der Daten, die wir für Sie halten, informieren wir
              Sie unverzüglich, spätestens innerhalb von 48 Stunden, mit dem, was wir wissen.
            </li>
            <li>
              Wir geben Ihnen die Informationen, die Sie brauchen, um die Einhaltung dieses Vertrags
              nachzuweisen, und beantworten vernünftige Fragen dazu. Der Verschlüsselungscode ist
              quelloffen, sodass Sie oder ein Prüfer ihn kontrollieren können.
            </li>
          </ul>
        </Clause>

        <Clause title="Wer sonst beteiligt ist">
          <p>Sie stimmen zu, dass wir diese Unterauftragsverarbeiter einsetzen:</p>
          <ul>
            <li>
              <strong>Timeweb Cloud</strong>, Russland: stellt den Server, der Kontodaten hält und
              die verschlüsselten Dateien speichert. Die Dateien erhält es nur als Chiffretext.
            </li>
            <li>
              <strong>Hetzner Online</strong>, Deutschland: leitet für eine Übergangszeit nach
              unserem Umzug Verbindungen weiter, die noch an unserer früheren Adresse ankommen. Es
              speichert nichts.
            </li>
            <li>
              <strong>Resend</strong>, USA: versendet unsere E-Mails, etwa Anmeldecodes und die
              Nachricht, dass Dateien eingetroffen sind. Es erhält Ihre E-Mail-Adresse und die
              Nachricht, nie Ihre Dateien. Die Übermittlung stützt sich auf die
              Standardvertragsklauseln der Europäischen Kommission.
            </li>
          </ul>
          <p>
            Für Russland gibt es keinen Angemessenheitsbeschluss der Europäischen Kommission. Was
            dort von den von Ihnen gesammelten Daten liegt, ist Chiffretext, verschlüsselt mit
            Schlüsseln, die weder wir noch Timeweb Cloud haben; die lesbaren Kontodaten beschränken
            sich auf das, was die Datenschutzerklärung aufführt.
          </p>
          <p>
            Wir informieren Sie mindestens 30 Tage per E-Mail, bevor wir einen
            Unterauftragsverarbeiter hinzufügen oder ersetzen. Sind Sie dagegen, können Sie Ihr
            Konto schließen, bevor die Änderung gilt. Wir verpflichten jeden
            Unterauftragsverarbeiter auf Datenschutzbedingungen, die mindestens so streng sind wie
            diese.
          </p>
        </Clause>

        <Clause title="Wenn er endet">
          <p>
            Sie können Ihre Dateien jederzeit herunterladen und löschen, oder Ihr ganzes Konto. Das
            Löschen eines Kontos entfernt seine Dateien, Ordner und Links sofort aus dem Speicher;
            Kopien der Kontodatenbank in unseren Sicherungen verfallen innerhalb von 14 Tagen. Ihre
            Dateien liegen nie lesbar in unseren Sicherungen.
          </p>
        </Clause>

        <Clause title="Ihre Seite">
          <p>
            Sie sind dafür verantwortlich, eine Rechtsgrundlage für das zu haben, was Sie sammeln,
            die Betroffenen zu informieren und Passwort und Wiederherstellungsschlüssel sicher
            aufzubewahren. Gehen beide verloren, kann niemand, auch wir nicht, die Daten
            wiederherstellen.
          </p>
        </Clause>
      </>
    ),
  },
};

export default de;
