import Link from "next/link";
import { Metadata } from "next";
import styles from "./page.module.css";
import { Vertical } from "../_components/Layouts";

export const metadata: Metadata = {
  title: "DATENSCHUTZ",
};

export default function Datenschutz() {
  return (
    <div className={styles.page}>
      <Vertical>
        <h2>Datenschutzerklärung</h2>
        <p>
          Diese Datenschutzerklärung klärt Sie über die Art, den Umfang und
          Zweck der Verarbeitung von personenbezogenen Daten (nachfolgend kurz
          „Daten“) innerhalb unseres Onlineangebotes und der mit ihm verbundenen
          Webseiten, Funktionen und Inhalte sowie externen Onlinepräsenzen, wie
          z.B. unser Social Media Profile auf (nachfolgend gemeinsam bezeichnet
          als „Onlineangebot“). Im Hinblick auf die verwendeten
          Begrifflichkeiten, wie z.B. „Verarbeitung“ oder „Verantwortlicher“
          verweisen wir auf die Definitionen im Art. 4 der
          Datenschutzgrundverordnung (DSGVO)!
        </p>
      </Vertical>

      <Vertical>
        <h2>Verantwortliche</h2>
        <p>
          Kathrin Freihube
          <br />
          Fichardstraße 49
          <br />
          60318 Frankfurt am Main
          <br />
          Mobil: 0179 4920046
          <br />
        </p>
      </Vertical>

      <Vertical>
        <h2>Arten der verarbeiteten Daten: </h2>
        <p>
          &#8211; Bestandsdaten (z.B., Namen, Adressen).
          <br />
          &#8211; Kontaktdaten (z.B., E-Mail, Telefonnummern).
          <br />
          &#8211; Inhaltsdaten (z.B., Texteingaben, Fotografien, Videos).
          <br />
          &#8211; Nutzungsdaten (z.B., besuchte Webseiten, Interesse an
          Inhalten, Zugriffszeiten).
          <br />
          &#8211; Meta-/Kommunikationsdaten (z.B., Geräte-Informationen,
          IP-Adressen).
        </p>
      </Vertical>

      <Vertical>
        <h2>Kategorien betroffener Personen</h2>
        <p>
          Besucher und Nutzer des Onlineangebotes (Nachfolgend bezeichnen wir
          die betroffenen Personen zusammenfassend auch als „Nutzer“).
        </p>
      </Vertical>

      <Vertical>
        <h2>Zweck der Verarbeitung</h2>
        <p>
          &#8211; Zurverfügungstellung des Onlineangebotes, seiner Funktionen
          und Inhalte.
          <br />
          &#8211; Beantwortung von Kontaktanfragen und Kommunikation mit
          Nutzern.
          <br />
          &#8211; Sicherheitsmaßnahmen.
          <br />
          &#8211; Reichweitenmessung/Marketing
        </p>
      </Vertical>

      <Vertical>
        <h2>Verwendete Begrifflichkeiten</h2>
        <p>
          „Verarbeitung“ ist jeder mit oder ohne Hilfe automatisierter Verfahren
          ausgeführte Vorgang oder jede solche Vorgangsreihe im Zusammenhang mit
          personenbezogenen Daten. Der Begriff reicht weit und umfasst praktisch
          jeden Umgang mit Daten.
        </p>
        <p>
          Als „Verantwortlicher“ wird die natürliche oder juristische Person,
          Behörde, Einrichtung oder andere Stelle, die allein oder gemeinsam mit
          anderen über die Zwecke und Mittel der Verarbeitung von
          personenbezogenen Daten entscheidet, bezeichnet.
        </p>
      </Vertical>

      <Vertical>
        <h2>Maßgebliche Rechtsgrundlagen</h2>
        <p>
          Nach Maßgabe des Art. 13 DSGVO teilen wir Ihnen die Rechtsgrundlagen
          unserer Datenverarbeitungen mit. Sofern die Rechtsgrundlage in der
          Datenschutzerklärung nicht genannt wird, gilt Folgendes: Die
          Rechtsgrundlage für die Einholung von Einwilligungen ist Art. 6 Abs. 1
          lit. a und Art. 7 DSGVO, die Rechtsgrundlage für die Verarbeitung zur
          Erfüllung unserer Leistungen und Durchführung vertraglicher Maßnahmen
          sowie Beantwortung von Anfragen ist Art. 6 Abs. 1 lit. b DSGVO, die
          Rechtsgrundlage für die Verarbeitung zur Erfüllung unserer rechtlichen
          Verpflichtungen ist Art. 6 Abs. 1 lit. c DSGVO, und die
          Rechtsgrundlage für die Verarbeitung zur Wahrung unserer berechtigten
          Interessen ist Art. 6 Abs. 1 lit. f DSGVO. Für den Fall, dass
          lebenswichtige Interessen der betroffenen Person oder einer anderen
          natürlichen Person eine Verarbeitung personenbezogener Daten
          erforderlich machen, dient Art. 6 Abs. 1 lit. d DSGVO als
          Rechtsgrundlage.
        </p>
      </Vertical>

      <Vertical>
        <h2>Sicherheitsmaßnahmen</h2>
        <p>
          Wir treffen nach Maßgabe des Art. 32 DSGVO unter Berücksichtigung des
          Stands der Technik, der Implementierungskosten und der Art, des
          Umfangs, der Umstände und der Zwecke der Verarbeitung sowie der
          unterschiedlichen Eintrittswahrscheinlichkeit und Schwere des Risikos
          für die Rechte und Freiheiten natürlicher Personen, geeignete
          technische und organisatorische Maßnahmen, um ein dem Risiko
          angemessenes Schutzniveau zu gewährleisten.
        </p>
        <p>
          Zu den Maßnahmen gehören insbesondere die Sicherung der
          Vertraulichkeit, Integrität und Verfügbarkeit von Daten durch
          Kontrolle des physischen Zugangs zu den Daten, als auch des sie
          betreffenden Zugriffs, der Eingabe, Weitergabe, der Sicherung der
          Verfügbarkeit und ihrer Trennung. Des Weiteren haben wir Verfahren
          eingerichtet, die eine Wahrnehmung von Betroffenenrechten, Löschung
          von Daten und Reaktion auf Gefährdung der Daten gewährleisten. Ferner
          berücksichtigen wir den Schutz personenbezogener Daten bereits bei der
          Entwicklung, bzw. Auswahl von Hardware, Software sowie Verfahren,
          entsprechend dem Prinzip des Datenschutzes durch Technikgestaltung und
          durch datenschutzfreundliche Voreinstellungen (Art. 25 DSGVO).
        </p>
      </Vertical>

      <Vertical>
        <h2>Rechte der betroffenen Personen</h2>
        <p>
          Sie haben das Recht, eine Bestätigung darüber zu verlangen, ob
          betreffende Daten verarbeitet werden und auf Auskunft über diese Daten
          sowie auf weitere Informationen und Kopie der Daten entsprechend Art.
          15 DSGVO.
        </p>
        <p>
          Sie haben entsprechend. Art. 16 DSGVO das Recht, die Vervollständigung
          der Sie betreffenden Daten oder die Berichtigung der Sie betreffenden
          unrichtigen Daten zu verlangen.
        </p>
        <p>
          Sie haben nach Maßgabe des Art. 17 DSGVO das Recht zu verlangen, dass
          betreffende Daten unverzüglich gelöscht werden, bzw. alternativ nach
          Maßgabe des Art. 18 DSGVO eine Einschränkung der Verarbeitung der
          Daten zu verlangen.
        </p>
        <p>
          Sie haben das Recht zu verlangen, dass die Sie betreffenden Daten, die
          Sie uns bereitgestellt haben nach Maßgabe des Art. 20 DSGVO zu
          erhalten und deren Übermittlung an andere Verantwortliche zu fordern.
        </p>
        <p>
          Sie haben ferner gem. Art. 77 DSGVO das Recht, eine Beschwerde bei der
          zuständigen Aufsichtsbehörde einzureichen.
        </p>
      </Vertical>

      <Vertical>
        <h2>Widerrufsrecht</h2>
        <p>
          Sie haben das Recht, erteilte Einwilligungen gem. Art. 7 Abs. 3 DSGVO
          mit Wirkung für die Zukunft zu widerrufen.
        </p>
      </Vertical>

      <Vertical>
        <h2>Widerspruchsrecht</h2>
        <p>
          Sie können der künftigen Verarbeitung der Sie betreffenden Daten nach
          Maßgabe des Art. 21 DSGVO jederzeit widersprechen. Der Widerspruch
          kann insbesondere gegen die Verarbeitung für Zwecke der Direktwerbung
          erfolgen.
        </p>
      </Vertical>

      <Vertical>
        <h2>Kontaktaufnahme</h2>
        <p>
          Bei der Kontaktaufnahme mit uns (z.B. per Kontaktformular, E-Mail,
          Telefon oder via sozialer Medien) werden die Angaben des Nutzers zur
          Bearbeitung der Kontaktanfrage und deren Abwicklung gem. Art. 6 Abs. 1
          lit. b. (im Rahmen vertraglicher-/vorvertraglicher Beziehungen), Art.
          6 Abs. 1 lit. f. (andere Anfragen) DSGVO verarbeitet..
        </p>
        <p>
          Wir löschen die Anfragen, sofern diese nicht mehr erforderlich sind.
          Wir überprüfen die Erforderlichkeit alle zwei Jahre; Ferner gelten die
          gesetzlichen Archivierungspflichten.
        </p>
      </Vertical>

      <Vertical>
        <h2>Newsletter</h2>
        <p>
          Mit den nachfolgenden Hinweisen informieren wir Sie über die Inhalte
          unseres Newsletters sowie das Anmelde-, Versand- und das statistische
          Auswertungsverfahren sowie Ihre Widerspruchsrechte auf. Indem Sie
          unseren Newsletter abonnieren, erklären Sie sich mit dem Empfang und
          den beschriebenen Verfahren einverstanden.
        </p>
        <p>
          Inhalt des Newsletters: Wir versenden Newsletter, E-Mails und weitere
          elektronische Benachrichtigungen mit werblichen Informationen
          (nachfolgend „Newsletter“) nur mit der Einwilligung der Empfänger oder
          einer gesetzlichen Erlaubnis. Sofern im Rahmen einer Anmeldung zum
          Newsletter dessen Inhalte konkret umschrieben werden, sind sie für die
          Einwilligung der Nutzer maßgeblich. Im Übrigen enthalten unsere
          Newsletter Informationen zu unseren Leistungen und uns.
        </p>
        <p>
          Double-Opt-In und Protokollierung: Die Anmeldung zu unserem Newsletter
          erfolgt in einem sog. Double-Opt-In-Verfahren. D.h. Sie erhalten nach
          der Anmeldung eine E-Mail, in der Sie um die Bestätigung Ihrer
          Anmeldung gebeten werden. Diese Bestätigung ist notwendig, damit sich
          niemand mit fremden E-Mailadressen anmelden kann. Die Anmeldungen zum
          Newsletter werden protokolliert, um den Anmeldeprozess entsprechend
          den rechtlichen Anforderungen nachweisen zu können. Hierzu gehört die
          Speicherung des Anmelde- und des Bestätigungszeitpunkts, als auch der
          IP-Adresse. Ebenso werden die Änderungen Ihrer bei dem
          Versanddienstleister gespeicherten Daten protokolliert.
        </p>
        <p>
          Anmeldedaten: Um sich für den Newsletter anzumelden, reicht es aus,
          wenn Sie Ihre E-Mailadresse angeben. Optional bitten wir Sie einen
          Namen, zwecks persönlicher Ansprache im Newsletters anzugeben.
        </p>
        <p>
          Der Versand des Newsletters und die mit ihm verbundene Erfolgsmessung
          erfolgen auf Grundlage einer Einwilligung der Empfänger gem. Art. 6
          Abs. 1 lit. a, Art. 7 DSGVO i.V.m § 7 Abs. 2 Nr. 3 UWG.
        </p>
        <p>
          Die Protokollierung des Anmeldeverfahrens erfolgt auf Grundlage
          unserer berechtigten Interessen gem. Art. 6 Abs. 1 lit. f DSGVO. Unser
          Interesse richtet sich auf den Einsatz eines nutzerfreundlichen sowie
          sicheren Newslettersystems, das sowohl unseren geschäftlichen
          Interessen dient, als auch den Erwartungen der Nutzer entspricht und
          uns ferner den Nachweis von Einwilligungen erlaubt.
        </p>
        <p>
          Kündigung/Widerruf &#8211; Sie können den Empfang unseres Newsletters
          jederzeit kündigen, d.h. Ihre Einwilligungen widerrufen. Einen Link
          zur Kündigung des Newsletters finden Sie am Ende eines jeden
          Newsletters. Wir können die ausgetragenen E-Mailadressen bis zu drei
          Jahren auf Grundlage unserer berechtigten Interessen speichern bevor
          wir sie löschen, um eine ehemals gegebene Einwilligung nachweisen zu
          können. Die Verarbeitung dieser Daten wird auf den Zweck einer
          möglichen Abwehr von Ansprüchen beschränkt. Ein individueller
          Löschungsantrag ist jederzeit möglich, sofern zugleich das ehemalige
          Bestehen einer Einwilligung bestätigt wird.
        </p>
      </Vertical>

      <Vertical>
        <h2>Hosting und E-Mail-Versand</h2>
        <p>
          Die von uns in Anspruch genommenen Hosting-Leistungen dienen der
          Zurverfügungstellung der folgenden Leistungen: Infrastruktur- und
          Plattformdienstleistungen, Rechenkapazität, Speicherplatz und
          Datenbankdienste, E-Mail-Versand, Sicherheitsleistungen sowie
          technische Wartungsleistungen, die wir zum Zwecke des Betriebs dieses
          Onlineangebotes einsetzen.
        </p>
        <p>
          Hierbei verarbeiten wir, bzw. unser Hostinganbieter Bestandsdaten,
          Kontaktdaten, Inhaltsdaten, Vertragsdaten, Nutzungsdaten, Meta- und
          Kommunikationsdaten von Kunden, Interessenten und Besuchern dieses
          Onlineangebotes auf Grundlage unserer berechtigten Interessen an einer
          effizienten und sicheren Zurverfügungstellung dieses Onlineangebotes
          gem. Art. 6 Abs. 1 lit. f DSGVO i.V.m. Art. 28 DSGVO (Abschluss
          Auftragsverarbeitungsvertrag).
        </p>
      </Vertical>

      <Vertical>
        <h2>Erhebung von Zugriffsdaten und Logfiles</h2>
        <p>
          Wir, bzw. unser Hostinganbieter, erhebt auf Grundlage unserer
          berechtigten Interessen im Sinne des Art. 6 Abs. 1 lit. f. DSGVO Daten
          über jeden Zugriff auf den Server, auf dem sich dieser Dienst befindet
          (sogenannte Serverlogfiles). Zu den Zugriffsdaten gehören Name der
          abgerufenen Webseite, Datei, Datum und Uhrzeit des Abrufs, übertragene
          Datenmenge, Meldung über erfolgreichen Abruf, Browsertyp nebst
          Version, das Betriebssystem des Nutzers, Referrer URL (die zuvor
          besuchte Seite), IP-Adresse und der anfragende Provider.
        </p>
        <p>
          Logfile-Informationen werden aus Sicherheitsgründen (z.B. zur
          Aufklärung von Missbrauchs- oder Betrugshandlungen) für die Dauer von
          maximal 7 Tagen gespeichert und danach gelöscht. Daten, deren weitere
          Aufbewahrung zu Beweiszwecken erforderlich ist, sind bis zur
          endgültigen Klärung des jeweiligen Vorfalls von der Löschung
          ausgenommen.
        </p>
      </Vertical>

      <p>
        <Link href="https://datenschutz-generator.de" target="_blank">
          Erstellt mit Datenschutz-Generator.de von RA Dr. Thomas Schwenke
        </Link>
      </p>

      <Vertical>
        <h2>Analyse</h2>
        <p>
          Wir nutzen das Tool <Link href="https://umami.is">Umami</Link>, um das
          Besucherverhalten auf unserer Website zu analysieren – ganz
          transparent und datenschutzfreundlich. Umami speichert keine Daten im
          Browser der Nutzer und setzt keine Cookies ein. Die erfassten Daten
          werden sicher anonymisiert, sodass eine persönliche Identifikation
          ausgeschlossen ist. Wir hosten Umami auf unserem eigenen Server,
          wodurch keinerlei Daten an Dritte weitergegeben werden.
        </p>
        <p>
          Interessiert sind wir nur an Besucherzahlen: Gesamtbesuche,
          einzigartige Besucher und zeitliche Trends (z. B.
          täglich/wöchentlich). Beliebtheit einzelner Seiten: Seitenaufrufe pro
          Seite, durchschnittliche Verweildauer pro Seite und Absprungrate. Die
          Daten helfen uns, Inhalte besser zu planen und das Nutzererlebnis zu
          verbessern, bleiben jedoch anonym und sind nicht personenbezogen.
        </p>
      </Vertical>

      <Vertical>
        <h2>Cloudflare Turnstile</h2>
        <p>
          Auf der Newsletter-Anmeldeseite verwenden wir den Dienst Turnstile,
          betrieben von Cloudflare Inc. (101 Townsend St. San Francisco, CA
          94107, USA). Dieser Dienst schützt unseren Newsletter vor
          missbräuchlicher Verwendung. Hierzu analysiert Turnstile die IP
          Adresse und den User-Agent Header des Nutzers. Die Nutzung des
          Dienstes erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Weitere
          Informationen finden sie auf der{" "}
          <Link href="https://www.cloudflare.com/de-de/turnstile-privacy-policy/">
            Datenschutzerklärung von Turnstile
          </Link>
          .
        </p>
      </Vertical>
    </div>
  );
}
