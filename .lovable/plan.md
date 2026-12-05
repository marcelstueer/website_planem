# Leistungsseiten entschlacken: Übersicht plus Unterseiten

## 1. Bestandsaufnahme (aus dem Code gezählt, Wortzahlen grob)

| Seite | Abschnitte | Text ca. | Urteil |
| --- | --- | --- | --- |
| /leistungen | 3 | 380 Wörter | schlank, bleibt |
| /leistungen/mobilitaetskonzepte | 11 (Hero, 7 nummerierte, CTA, Baustellenfoto, Hintergrund) plus Stellplatzcheck | 1.250 Wörter plus Rechner | überladen |
| /leistungen/bedarfsausweis | 10 (Hero, Betrifft-das-Sie, Check, Termine, Änderungen, § 40 mit Diagramm, Unterstützung, FAQ, Quellen, CTA) | 1.000 Wörter | lang, aber ein Thema |
| /leistungen/energieberatung | 7 | 675 Wörter | mittel |
| /fuer-architekten | 6 | 730 Wörter | in Ordnung, bleibt |
| /aktuelles | 8, überwiegend Karussells | 290 Wörter | in Ordnung, bleibt |

Wirklich überladen ist nur Mobilitätskonzepte. Bedarfsausweis und Energieberatung zeigen beide den Abschnitt zu § 40 mit demselben Diagramm; das ist die eigentliche Doppelung dort.

## 2. Zielstruktur

### Mobilitätskonzepte
Übersicht `/leistungen/mobilitaetskonzepte`:
1. Hero mit den vier Nutzenpunkten (Knopf „Ablauf ansehen" bleibt, Textlink führt zum Stellplatzrechner)
2. Grundlagen, auf maximal drei Sätze aus dem vorhandenen Text gekürzt, mit BBSR-Quelle
3. Teaser-Kacheln zu den Unterseiten (Piktogramm, ein Satz, „Mehr erfahren")
4. Ablauf in sechs Schritten (bleibt hier: kurz, führt zur Anfrage, `#ablauf` bleibt gültig)
5. Drei FAQ: verpflichtend oder freiwillig, Dauer, mögliche Einsparung
6. Schluss-CTA, Baustellenfoto, einklappbarer Hintergrund

Unterseiten:
- `/leistungen/mobilitaetskonzepte/stellplatzrechner`: Stellplatzcheck mit Hinweisen, Düsseldorf-Einordnung, Quellen, Anfrage-Knöpfen und der FAQ „Wie funktioniert der Stellplatzcheck?"
- `/leistungen/mobilitaetskonzepte/wirtschaftlichkeit`: Rechenbeispiel, Fließtext, Quelle, FAQ „Was kostet die Erstellung …"
- `/leistungen/mobilitaetskonzepte/methodik`: Nutzeranalyse, Diagramm, Bausteine

Verbesserung gegenüber Ihrem Vorschlag:
- Förderung ist mit zwei Kacheln und einem Absatz zu dünn für eine eigene Seite. Empfehlung: als kurzer Block auf der Übersicht lassen (mit ihrer FAQ). Eine eigene Seite `/foerderung` ist möglich, wäre aber die schwächste (Variante B).
- Keine eigene FAQ-Seite. Jede Frage steht genau einmal, dort wo sie thematisch hingehört.
- Jede Unterseite endet mit „Gespräch anfragen" und Links zu den Nachbarseiten.

### Energieberatung und Bedarfsausweis
Keine Unterseiten. Stattdessen:
- § 40 mit Diagramm nur noch auf einer der beiden Seiten vollständig, auf der anderen zwei Sätze mit Link.
- Bedarfsausweis: Quellen einklappbar, sonst unverändert.

/leistungen, /aktuelles, /fuer-architekten: keine Strukturänderung, nur Linkziele anpassen.

## 3. Technik und Risiken

**Routen (damit die Übersicht kein Layout wird):**
```text
src/routes/leistungen.mobilitaetskonzepte.tsx                    nur <Outlet /> (wie leistungen.tsx)
src/routes/leistungen.mobilitaetskonzepte.index.tsx              Übersicht, createFileRoute("/leistungen/mobilitaetskonzepte/")
src/routes/leistungen.mobilitaetskonzepte.stellplatzrechner.tsx
src/routes/leistungen.mobilitaetskonzepte.wirtschaftlichkeit.tsx
src/routes/leistungen.mobilitaetskonzepte.methodik.tsx
```
Der heutige Seiteninhalt wandert in die Index-Datei. Die Adresse der Übersicht ändert sich nicht.

**Prerendering:** Jede Unterseite in die `pages`-Liste in vite.config.ts. Nach dem Build prüfen, dass `.output/public/leistungen/mobilitaetskonzepte/<unterseite>/index.html` existiert und den Seitentext enthält, und dass die Übersicht weiterhin erzeugt wird. Die vorhandene .htaccess liefert solche Ordner bereits aus.

**Ankerlinks:** Ein Anker (alles nach #) erreicht den Server nie, .htaccess kann ihn nicht umleiten. Lösung in zwei Teilen:
- Alle internen Links umstellen. Gefunden:
  - Leistungen-Seite, drei Mobilitäts-Kacheln: `#grundlagen`, `#kostenvorteile`, `#foerderung`
  - Kundenstern auf „Über planem": `#foerderung`, `#kostenvorteile`
  - Hero der Mobilitätsseite: `#ablauf`, `#stellplatzcheck`
  - Startseite, Footer, Aktuelles, Architekten-Seite: keine Anker auf die Mobilitätsseite (Architekten-Seite verlinkt nur die Seite selbst)
- Für alte Lesezeichen und geteilte Links: kleine Weiterleitung im Browser auf der Übersicht. `#stellplatzcheck` → Stellplatzrechner, `#kostenvorteile` → Wirtschaftlichkeit, `#methodik` → Methodik. `#grundlagen`, `#ablauf` und `#foerderung` bleiben auf der Übersicht bestehen.

**Redirects per .htaccess:** Keine nötig, weil keine bestehende Adresse entfällt. Sollte der Adressname des Rechners später geändert werden, kommt eine 301-Zeile in public/.htaccess. Der Kontaktformular-Wert „Stellplatzreduzierungscheck" bleibt unverändert.

**Title, Description, Breadcrumbs:** Jede Unterseite bekommt eigenen Titel (unter 60 Zeichen), eigene Description (unter 155 Zeichen), eigene og-Angaben und eine sichtbare Brotkrumenzeile (Leistungen / Mobilitätskonzepte / Unterseite) plus BreadcrumbList-JSON-LD. Titel und Description formuliere ich nur aus vorhandenem Text.

**JSON-LD:** Service bleibt nur auf der Übersicht. FAQPage steht nur auf Seiten, auf denen die Fragen sichtbar sind, und enthält genau diese Fragen. Die FAQ liegen als eine Liste mit Seitenzuordnung in `src/lib`, damit nichts doppelt gepflegt wird.

**Doppelte Inhalte:** Jeder Absatz existiert nur einmal. Die Übersicht bekommt gekürzte Teaser statt Kopien. Jede Seite erhält einen Canonical-Verweis auf sich selbst (heute hat keine Seite einen; siehe Entscheidung 6).

**Weitere Risiken:**
- Im Admin zugeordnete Diagramme hängen an der Adresse; sie bleiben auf der Übersicht, bis sie umgehängt werden.
- Die Unternavigation darf die Übersicht nicht als „aktiv" markieren, wenn eine Unterseite offen ist.
- Routing-Regel für AGENTS.md: Leistungsseiten mit Unterseiten bestehen aus Outlet-Datei plus Index-Datei.

**Stellplatzrechner für weitere Kommunen vorbereiten:**
```text
src/lib/stellplatz/kommunen/duesseldorf.ts   Name, Satzungsstand, Quellen, Maßnahmen, Regeln (Obergrenze, Schwelle, Fahrradersatz, Rundung), Kennzeichen „nur Beispiel, kein Einsatzgebiet"
src/lib/stellplatz/kommunen/index.ts          Liste der Kommunen
src/lib/stellplatz-check.ts                   Rechenfunktionen nehmen die Regeln der Kommune entgegen
```
Der Rechner zeigt eine Kommunen-Auswahl erst, wenn mehr als eine Kommune hinterlegt ist. Hinweistexte und Quellen kommen aus der Kommunen-Datei. Die bestehenden Tests (N=8, 24, 80, 100) müssen unverändert grün bleiben. Eine neue Kommune ist dann eine neue Datei plus Test, nach Ihrer fachlichen Prüfung der Satzung.

## 4. Navigation
Einverstanden: Unterseiten nicht ins Hauptmenü. Auf der Übersicht Teaser-Kacheln, auf jeder Unterseite Brotkrumen und darunter eine kleine Unternavigation (Übersicht, Stellplatzrechner, Wirtschaftlichkeit, Methodik), am Handy seitlich wischbar, aktuelle Seite markiert. Ergänzung: am Seitenende „Weiter mit …" zur nächsten Unterseite. Der Baustein wird so gebaut, dass er später für andere Leistungen wiederverwendbar ist.

## 5. Pakete und Aufwand
Schätzung anhand vergleichbarer Aufträge in diesem Projekt (je 3 bis 5 Credits); tatsächlicher Verbrauch kann abweichen.

| Paket | Inhalt | Credits ca. |
| --- | --- | --- |
| 1 | Routen umbauen, Unterseite Stellplatzrechner, Unternavigation und Brotkrumen, Prerender, Links und Anker-Weiterleitung, Build-Prüfung | 4 bis 5 |
| 2 | Unterseiten Wirtschaftlichkeit und Methodik, Übersicht kürzen, Teaser-Kacheln, FAQ verteilen, JSON-LD | 4 bis 5 |
| 3 | Rechner auf Kommunen-Dateien umstellen (ohne neue Kommune) | 3 bis 4 |
| 4 | Energieberatung und Bedarfsausweis: § 40 nur einmal, Quellen einklappen | 2 bis 3 |
| 5 | Canonical-Verweise auf allen Seiten, Kacheln auf /leistungen prüfen | 1 bis 2 |

Gesamt ca. 14 bis 19 Credits. Nach jedem Paket: Build, Typen, statische Ausgabe, Links und Formular prüfen.

## 6. Offene Entscheidungen für den Inhaber
1. **Schalter Architekten-Seite:** Im Auftrag steht, SHOW_ARCHITEKTEN_PAGE bleibe false. Er steht seit der Freigabe „unter Leistungen veröffentlichen" auf true, die Seite ist im Menü verlinkt. So lassen oder wieder verstecken? Ohne Antwort ändere ich daran nichts. SHOW_NL_PAGE ist false und bleibt so.
2. **Adressname:** „stellplatzrechner" oder „stellplatzcheck"? Das Werkzeug heißt auf der Seite „Stellplatzreduzierungscheck" und ist ausdrücklich eine Orientierung; „Rechner" kann mehr versprechen. Die Adresse sollte danach nicht mehr wechseln.
3. **Förderung:** kurzer Block auf der Übersicht (Empfehlung) oder eigene Unterseite?
4. **Baustellenfoto mit Text:** am Ende der Übersicht lassen (Empfehlung) oder auf die Methodik-Seite?
5. **§ 40 mit Diagramm:** vollständig auf Bedarfsausweis oder auf Energieberatung?
6. **Hauptadresse für Suchmaschinen:** Die Seite ist unter der IONOS-Domain und unter planem.lovable.app erreichbar. Welche Domain soll als Original gelten?
7. **Vorhandene Zahlen:** Die Mobilitätsseite nennt „bis zu 40 / 70 Prozent", „20.000 bis 40.000 Euro je Tiefgaragenplatz", das Münchner Rechenbeispiel, „500 Millionen Euro", „Start April 2026" und Charge@BW (Baden-Württemberg, kein Einsatzgebiet). Ich verschiebe sie unverändert. Auf eigenen Unterseiten und in deren Titeln stehen sie prominenter; bitte bestätigen, dass sie belegt sind, oder sagen, was vorsichtiger formuliert werden soll. Die bestehende Description („bis zu 70% weniger Stellplätze") bleibt bis dahin unangetastet.
8. **Admin-Texte:** Die Texte der Mobilitätsseite stehen heute fest im Code. Sollen die neuen Teaser und Unterseiten-Einleitungen im Admin bearbeitbar werden (eigenes Paket, ca. 3 Credits)?
