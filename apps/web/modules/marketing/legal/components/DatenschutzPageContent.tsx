/**
 * Standalone Datenschutzerklärung content – static JSX, matches app content.
 */

export function DatenschutzPageContent() {
	return (
		<div className="space-y-8 text-foreground/90">
			<section>
				<h2 className="mb-4 font-bold text-2xl">1. Verantwortlicher</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					HYPEZ LTD (Company Number: 13259001)
					{"\n"}71–75 Shelton Street, Covent Garden
					{"\n"}London, WC2H 9JQ
					{"\n"}Vereinigtes Königreich
					{"\n\n"}E-Mail: team@nokoly.com
					{"\n"}Datenschutzkontakt / Privacy Office: Ismail Ramadan
					{"\n"}E-Mail für Datenschutzanfragen: team@nokoly.com
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">2. Unser Grundsatz</h2>
				<p className="mb-4 leading-relaxed">
					Nokoly wurde für Eltern und Erziehungsberechtigte entwickelt. Wir
					erheben nur die Daten, die wir für den Betrieb der App wirklich
					brauchen. Wir verkaufen keine personenbezogenen Daten. Wir nutzen deine
					Daten nicht für Werbezwecke. Du hast jederzeit die volle Kontrolle
					über deine Informationen und kannst dein Konto sowie alle damit
					verbundenen Daten jederzeit löschen lassen.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">3. Welche Daten wir verarbeiten</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wir verarbeiten folgende Kategorien personenbezogener Daten:
					{"\n\n"}Kontodaten
					{"\n"}• E-Mail-Adresse
					{"\n"}• Anzeigename (von dir frei gewählt)
					{"\n"}• Anmeldemethode (E-Mail/Passwort, Google- oder Apple-Konto)
					{"\n\n"}Inhaltsdaten (von dir eingegeben)
					{"\n"}• Name, Alter und Geschlecht des Kindes
					{"\n"}• Namen von Familienmitgliedern (optional)
					{"\n"}• Besondere Wünsche oder Themen für die Geschichte (optional)
					{"\n"}• Von der App generierte Geschichten, Titelbilder und Audiodateien
					{"\n\n"}Stimmaufnahmen (nur bei Nutzung der Stimmfunktion)
					{"\n"}• Temporäre Aufnahme deiner Stimme zur Erstellung eines KI-Stimmmodells
					{"\n"}• Die Originalaufnahme wird nach Verarbeitung dauerhaft gelöscht
					{"\n\n"}Zahlungsdaten
					{"\n"}• Zahlungen werden vollständig über Apple In-App Purchase abgewickelt. Wir haben keinen Zugriff auf Kreditkarten- oder Kontodaten.
					{"\n\n"}Technische Betriebsdaten
					{"\n"}• App-Version und Betriebssystem
					{"\n"}• Absturzberichte zur Fehlerbehebung
					{"\n"}• Anonymisierte Nutzungsdaten zur App-Verbesserung (nur mit deiner Einwilligung)
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">4. Zwecke der Verarbeitung</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wir verarbeiten deine Daten für folgende Zwecke:
					{"\n\n"}• Bereitstellung der App: Erstellung und Verwaltung deines Kontos, Speicherung deiner Geschichten
					{"\n"}• Generierung von Inhalten: Erstellung personalisierter Geschichten, Bilder und Audio auf Basis deiner Eingaben
					{"\n"}• Stimmfunktion: Erstellung eines KI-Stimmmodells auf deinen ausdrücklichen Wunsch
					{"\n"}• Sicherheit & Fehlerbehebung: Erkennung und Behebung technischer Fehler
					{"\n"}• Abrechnung: Verwaltung von Abonnements und Käufen über Apple
					{"\n"}• App-Verbesserung: Analyse des Nutzungsverhaltens (nur mit Einwilligung, anonym)
					{"\n"}• Kommunikation: Beantwortung deiner Anfragen und Benachrichtigungen
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">5. Wie Geschichten, Bilder und Audio entstehen</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wenn du eine Geschichte erstellst, übermitteln wir die von dir eingegebenen Angaben – wie den Namen des Kindes, die gewählte Kategorie und optionale Wünsche – an externe KI-Dienstleister, die Text, Bild und Audio generieren.
					{"\n\n"}Diese Daten werden ausschließlich zur Erstellung deiner Geschichte verwendet. Sie werden nicht zum Training von KI-Modellen genutzt und nicht für kommerzielle Zwecke weiterverwendet.
					{"\n\n"}Die fertige Geschichte wird sicher auf europäischen Servern gespeichert und ist standardmäßig nur für dich sichtbar. Öffentlich zugängliche Geschichten werden ausschließlich von unserem redaktionellen Team freigegeben.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">6. Stimmfunktion und Stimmmodell</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Die optionale Stimmklonung (verfügbar im Familie Pro-Plan) funktioniert so:
					{"\n\n"}• Du nimmst eine Sprachprobe auf (ca. 30 Sekunden)
					{"\n"}• Die Aufnahme wird verschlüsselt an unseren Dienstleister für Sprachsynthese übermittelt
					{"\n"}• Dort wird ein KI-Stimmmodell erstellt
					{"\n"}• Die Originalaufnahme wird sofort und dauerhaft gelöscht
					{"\n"}• Das Stimmmodell bleibt aktiv, solange du dein Konto nutzt
					{"\n"}• Du kannst es jederzeit unter Konto → Meine Stimmen löschen
					{"\n"}• Bei Kontolöschung wird das Stimmmodell automatisch entfernt
					{"\n\n"}Da Stimmaufnahmen besondere Kategorien personenbezogener Daten darstellen können (Art. 9 DSGVO), erfolgt die Verarbeitung ausschließlich auf Grundlage deiner ausdrücklichen Einwilligung.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">7. Rechtsgrundlagen der Verarbeitung</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wir verarbeiten deine Daten auf folgenden Rechtsgrundlagen:
					{"\n\n"}• Kontoerstellung und App-Bereitstellung: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung)
					{"\n"}• Technische Betriebsdaten und Fehlerbehebung: Art. 6 Abs. 1 lit. f DSGVO (berechtigte Interessen)
					{"\n"}• Stimmaufnahmen und Stimmklonung: Art. 9 Abs. 2 lit. a DSGVO (ausdrückliche Einwilligung)
					{"\n"}• Nutzungsanalyse: Art. 6 Abs. 1 lit. a DSGVO (Einwilligung)
					{"\n"}• Beantwortung von Anfragen: Art. 6 Abs. 1 lit. f DSGVO (berechtigte Interessen)
					{"\n"}• Gesetzliche Pflichten: Art. 6 Abs. 1 lit. c DSGVO
					{"\n\n"}Wo wir uns auf berechtigte Interessen stützen, hast du das Recht, Widerspruch einzulegen.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">8. Empfänger und Dienstleister</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wir geben deine Daten nicht an Dritte zu Werbezwecken weiter. Für den Betrieb der App setzen wir folgende Auftragsverarbeiter ein, mit denen wir Verträge gemäß Art. 28 DSGVO geschlossen haben:
					{"\n\n"}• Google Ireland Limited – Cloud-Infrastruktur, Authentifizierung (EU)
					{"\n"}• OpenAI, LLC – KI-gestützte Text- und Bildgenerierung (USA)
					{"\n"}• ElevenLabs, Inc. – Sprachsynthese und Stimmmodelle (USA)
					{"\n"}• Apple Inc. – In-App-Käufe und Zahlungsabwicklung (USA)
					{"\n"}• Functional Software, Inc. (Sentry) – Fehlerprotokollierung (EU)
					{"\n"}• PostHog, Inc. – Anonyme Nutzungsanalyse (EU)
					{"\n\n"}Weitere Informationen zu Schutzmaßnahmen kannst du jederzeit unter team@nokoly.com anfragen.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">9. Drittlandübermittlungen</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Einige unserer Dienstleister haben ihren Sitz in den USA. Die Übermittlung personenbezogener Daten erfolgt auf Grundlage von Standardvertragsklauseln (SCCs) gemäß Art. 46 Abs. 2 lit. c DSGVO, die von der Europäischen Kommission genehmigt wurden.
					{"\n\n"}Betroffen sind: OpenAI (Textgenerierung, Bildgenerierung), ElevenLabs (Sprachsynthese), Apple (Zahlungsabwicklung).
					{"\n\n"}Eine Kopie der anwendbaren Schutzmaßnahmen kann auf Anfrage unter team@nokoly.com bereitgestellt werden.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">10. Speicherdauer</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wir speichern deine Daten nur so lange, wie es für die jeweiligen Zwecke notwendig ist:
					{"\n\n"}• Kontodaten: Bis zur Löschung deines Kontos
					{"\n"}• Generierte Geschichten, Bilder, Audio: Bis zur Kontolöschung oder gezielten Löschung
					{"\n"}• Stimmaufnahmen (Original): Werden unmittelbar nach Modellerstellung gelöscht
					{"\n"}• Stimmmodell: Bis zur Löschung des Stimmmodells oder des Kontos
					{"\n"}• Absturzberichte: 30 Tage nach Erfassung
					{"\n"}• Anonyme Nutzungsanalysedaten: 12 Monate
					{"\n"}• Supportkommunikation: 2 Jahre nach Abschluss
					{"\n"}• Zahlungsbelege: Gemäß gesetzlicher Aufbewahrungspflichten (bis zu 7 Jahre)
					{"\n\n"}Nach Ablauf der jeweiligen Frist werden Daten routinemäßig gelöscht oder anonymisiert.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">11. Analyse und ähnliche Technologien</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wir setzen PostHog Analytics (EU-Serverstandort) ein, um die Nutzung von Nokoly zu verstehen und die App zu verbessern.
					{"\n\n"}Die Analyse:
					{"\n"}• erfasst kein Verhalten, das dir als Person zugeordnet werden kann
					{"\n"}• verwendet keine Cookies im klassischen Sinne
					{"\n"}• wird ausschließlich auf EU-Servern verarbeitet
					{"\n"}• erfolgt nur mit deiner ausdrücklichen Einwilligung
					{"\n\n"}Einwilligung verwalten: Konto → Einstellungen → Cookie-Einstellungen
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">12. Kinder und elterliche Verantwortung</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Nokoly richtet sich ausschließlich an Eltern und Erziehungsberechtigte ab 18 Jahren. Kinder erstellen keine eigenen Konten und nutzen die App nicht selbst.
					{"\n\n"}Alle Angaben zu Kindern – wie Name, Alter oder Geschlecht – werden von Eltern oder Erziehungsberechtigten eingegeben und ausschließlich zur Personalisierung der Geschichten verwendet.
					{"\n\n"}Wir erheben keine Daten direkt von Kindern. Sollte uns bekannt werden, dass eine minderjährige Person ohne elterliche Zustimmung ein Konto erstellt hat, löschen wir die Daten umgehend. Meldungen bitte an: team@nokoly.com.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">13. Deine Rechte nach der DSGVO</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Du hast folgende Rechte gegenüber uns:
					{"\n\n"}• Auskunft (Art. 15): Welche Daten haben wir gespeichert?
					{"\n"}• Berichtigung (Art. 16): Unrichtige Daten korrigieren lassen
					{"\n"}• Löschung (Art. 17): Löschung aller Daten – schnellster Weg: Konto → Konto löschen in der App
					{"\n"}• Einschränkung der Verarbeitung (Art. 18): Verarbeitung vorübergehend beschränken
					{"\n"}• Datenübertragbarkeit (Art. 20): Daten in maschinenlesbarem Format erhalten
					{"\n"}• Widerspruch (Art. 21): Bei Verarbeitung auf Basis berechtigter Interessen
					{"\n"}• Widerruf der Einwilligung (Art. 7 Abs. 3): Jederzeit mit Wirkung für die Zukunft möglich
					{"\n\n"}Alle Anfragen an: team@nokoly.com
					{"\n"}Wir antworten innerhalb von 30 Tagen.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">14. Beschwerderecht</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wenn du der Ansicht bist, dass deine Daten nicht rechtmäßig verarbeitet werden, hast du das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.
					{"\n\n"}Zuständig für HYPEZ LTD (UK):
					{"\n"}Information Commissioner&apos;s Office (ICO)
					{"\n"}Wycliffe House, Water Lane, Wilmslow, Cheshire, SK9 5AF
					{"\n"}Website: ico.org.uk
					{"\n\n"}Als EU-Nutzer kannst du dich auch an die Datenschutzbehörde deines Wohnsitzlandes wenden. Eine Übersicht der EU-Behörden findest du unter: edpb.europa.eu
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">15. Keine automatisierten Entscheidungen</h2>
				<p className="mb-4 leading-relaxed">
					Wir treffen keine automatisierten Entscheidungen, die für dich rechtliche
					Wirkung entfalten oder dich in ähnlicher Weise erheblich beeinträchtigen
					(Art. 22 DSGVO). Es findet kein Profiling im Sinne der DSGVO statt.
				</p>
			</section>

			<hr className="border-border" />

			<section>
				<h2 className="mb-4 font-bold text-2xl">16. Änderungen dieser Datenschutzerklärung</h2>
				<p className="mb-4 leading-relaxed whitespace-pre-line">
					Wir passen diese Erklärung regelmäßig an technische oder rechtliche Änderungen an. Bei wesentlichen Änderungen informieren wir dich per E-Mail mindestens 14 Tage vor Inkrafttreten.
					{"\n\n"}Die jeweils aktuelle Fassung findest du jederzeit unter:
					{"\n"}Konto → Datenschutzerklärung
				</p>
			</section>

			<hr className="border-border" />

			<p className="text-sm text-foreground/70">
				Stand: März 2026 · HYPEZ LTD · team@nokoly.com
			</p>
		</div>
	);
}
