# Checkliste Anwendung nach Doku

Seite: `index.html` („UXSchmiede – Vorschau“)
Erstellt aus Core v1.21.1: `docs/components/*.md` und `application.md` (Globale Regeln).

## Auftrag

Prüfe, ob die Seite die Components so einsetzt, wie die Regeln unten es verlangen. Du siehst nur den Auszug der Seite und die Regeln, nicht wie die Seite entstanden ist.

- Nur Regeln aus dieser Liste, mit ihrer ID. Keine eigenen Regeln, keine Geschmacksurteile.
- Zu jedem Fund ein **wörtliches** Zitat aus dem Regeltext (mindestens 3 Wörter). Funde ohne passendes Zitat werden verworfen.
- Technische Werte (Tokens, Kontraste, Pixel) prüfen Stufe 1 und 2. Hier geht es um die Anwendung: richtige Component, richtige Variante, Inhalt, Zustände, Anordnung.
- Stufe: **error** = klarer Verstoß gegen „Wann nicht verwenden“, ein ❌/Don't oder eine Globale Regel. **warning** = ein ✅/Do wird wahrscheinlich nicht befolgt, oder der Verstoß hängt von Kontext ab, den der Auszug nur andeutet. **hint** = Microcopy oder Formulierung.
- Lässt sich eine Regel aus dem Auszug nicht beurteilen (z. B. Verhalten bei Fehlern, das erst nach einer Eingabe sichtbar wird), trag ihre ID unter `notCheckable` ein, statt zu raten.
- Gib nur JSON in diesem Format zurück:

```json
{
  "page": "<Pfad der Seite, wie oben>",
  "checklist": "<Pfad dieser Checkliste>",
  "findings": [
    {
      "rule": "<Regel-ID aus der Liste, z. B. dialog.do.2>",
      "quote": "<wörtlicher Ausschnitt aus dem Regeltext, mindestens 3 Wörter>",
      "severity": "error | warning | hint",
      "ref": "<Nummer des Elements aus dem Auszug, z. B. #12>",
      "element": "<das Element aus dem Auszug>",
      "message": "<ein Satz: was genau verstößt, auf Deutsch>"
    }
  ],
  "notCheckable": ["<Regel-IDs, die sich aus dem Auszug nicht beurteilen lassen>"]
}
```

## Components auf der Seite

- `alert` (erkannt an .alert)
- `button` (erkannt an .button)
- `card` (erkannt an .card)
- `checkbox` (erkannt an .checkbox)
- `chip` (erkannt an .chip)
- `form-field` (erkannt an .form-field)
- `header` (erkannt an .site-header)
- `link-button` (erkannt an .link-button)
- `toggle` (erkannt an .toggle)

## Regeln

### global · Globale Regeln

- **global.1** Components verwenden **nur Semantic-Tokens**, nie Primitives. - Falsch: `var(--color-accent1-500)` / `var(--space-400)` - Richtig: `var(--color-action-primary-none)` / `var(--space-inset-m)`  
  _Quelle: application.md:15_
- **global.2** **`action.primary` (Coral) ist der Primary-Aktion vorbehalten** (Primary Button, Submit) und wird sparsam eingesetzt – in der Regel **eine pro Section**. Sky ist **nicht** nur Zustand: Secondary- und Tertiary-Buttons sind Sky und stehen oft direkt neben einem Primary. Selection-Zustände (aktives Segment, aktiver Chip, ausgewählte Option, Checkbox, Radio, Toggle) nutzen ebenfalls Sky (`fill.accent2.subtle` + `border.accent2` + `text.accent2`), **nie** Coral. **Ausnahme Navigation (ADR 0007):** Die aktuelle Seite (Sidebar) und das ausgewählte Navigations-Item im List Item sind Coral (`fill.accent1.*` + `border.accent1` + `text.accent1`). Merksatz: Coral = wo bin ich / was soll ich tun, Sky = was habe ich ausgewählt. **Getönte Flächen nie mit grauem Rahmen:** Eine Coral- oder Sky-getönte Fläche bekommt, wenn sie einen Rahmen hat, einen Rahmen ihrer eigenen Farbe, eine Spur dunkler als die Fläche (`border.accent1Subtle` bzw. `border.accent2Subtle`), nie `border.default`.  
  _Quelle: application.md:18_
- **global.3** Eine Eigenschaft = ein Token-Typ: Hintergrund → `bg.*`/`surface.*`/`fill.*`/ `action.*`; Text → `text.*`; Rahmen → `border.*`; Abstand → `space.*`; Ecke → `radius.*`; feste Höhe → `size.*`.  
  _Quelle: application.md:30_
- **global.4** Kein hartkodierter Farb-, Abstands-, Radius- oder Größenwert. Fehlt ein Token, erst in `tokens.json` anlegen. Maße kommen als **rem** aus dem Build (16 px = 1 rem), damit sie mit der Grundschrift der Nutzer mitwachsen; eigene Maße ebenfalls in rem. px nur für Haarlinien (1–2 px) und Medienabfragen.  
  _Quelle: application.md:33_
- **global.5** Jeder interaktive Component: sichtbarer `:focus-visible`-Zustand (`border.focus`), korrekte ARIA, Tastaturbedienung.  
  _Quelle: application.md:37_
- **global.6** Text-Rolle (`textStyle.*`) liefert Größe + line-height + Schriftart. Das **Gewicht** wird separat über `weight.*` gesetzt (siehe Gewicht-Tabelle unten).  
  _Quelle: application.md:39_
- **global.7** **Auf `bg.variant`** Linkfarbe und Trennlinien über die `*OnVariant`-Tokens (`text.accent1OnVariant`, `text.accent2OnVariant`, `border.onVariant`). Im Core sind sie gleich der Grundfarbe; eine Brand mit getöntem `bg.variant` setzt dort dunklere bzw. passende Werte. Eine Section auf `bg.variant` darf `--color-text-accent*` lokal auf den `*OnVariant`-Token umbiegen.  
  _Quelle: application.md:41_
- **global.8** **Gekippte Flächen** (Hero-Balken, Footer): `bg.inverse` + `text.inverse`. Text auf Fotos: Verlauf von `scrim.start` nach `scrim.end` darüberlegen, nie Text ohne Scrim auf ein Foto setzen.  
  _Quelle: application.md:46_
- **global.9** **Disabled oder ausblenden (entschieden 2026-12-09):** Jeder interaktive Component hat einen gültigen Disabled-Zustand: dieselbe Variante mit `opacity.disabled` (0,5), `cursor: not-allowed`, ohne Hover und Fokus (`:disabled` bzw. `aria-disabled="true"`). In Figma ist das der Zustand `state=disabled`. - **Deaktivieren**, wenn der Nutzer etwas tun kann, es aber gerade nicht geht (Pflichtfeld fehlt, Schritt noch nicht erreicht, Kontingent erschöpft). Das ist der Normalfall. Wo möglich daneben sagen, warum. - **Ausblenden** nur, wenn die Aktion den Nutzer nicht betrifft, z. B. Admin-Funktionen für Nutzer ohne Admin-Rechte. Das ist eine Ausnahme und entsteht im UI, nicht im Component. - Die aktuelle Seite (Navigation) ist nie deaktiviert.  
  _Quelle: application.md:49_
- **global.10** **Keine Elevation für Content (entschieden 2026-12-09, Cards ausgenommen seit 2026-12-14):** Content-Flächen (Choice Card, Panels) liegen flach und grenzen sich über Rahmen oder Fläche ab. Schatten (`elevation.*`) nur für schwebende Ebenen über dem Content (Dialog, Listbox, Toast, Banner, Sidebar-Overlay) und für Teile von Controls (Toggle-Knopf). **Ausnahme Card:** Cards dürfen Elevation tragen, im Ruhezustand oder beim Hover, immer über `elevation.*`. Im Core ist die Card flach; eine Brand oder Seite setzt den Schatten.  
  _Quelle: application.md:59_
- **global.11** **Innenabstand nach Breite des Components (entschieden 2026-12-09):** Cards richten den Innenabstand nach ihrer eigenen Breite (Container Query), nicht nach dem Viewport: links/rechts bis 360 px `space.inset.card`, ab 361 px `space.inset.cardM`, ab 600 px `space.inset.cardL`; oben/unten entsprechend `cardBlock`, `cardBlockM`, `cardBlockL`. Im Contract als `$container: s | m | l`, Figma zeigt `s`. ---  
  _Quelle: application.md:65_

### alert · Wann verwenden

- **alert.wann.1** Nach einer Aktion, z. B. „Gespeichert“ oder „Fehler beim Speichern“.  
  _Quelle: docs/components/alert.md:24_
- **alert.wann.2** Für einen wichtigen Hinweis, der auf der Seite stehen bleibt, z. B. eine Frist oder eine geänderte Regel.  
  _Quelle: docs/components/alert.md:25_

### alert · Wann nicht verwenden

- **alert.nicht.1** Situation: Fehler in einem einzelnen Feld · Stattdessen: Fehlermeldung am Feld (Form Field)  
  _Quelle: docs/components/alert.md:31_
- **alert.nicht.2** Situation: Nur der Zustand eines Elements · Stattdessen: [Status Chip](./status-chip.md)  
  _Quelle: docs/components/alert.md:32_

### alert · Inhalt & Microcopy

- **alert.text.1** Titel: was passiert ist. Text: was jetzt zu tun ist.  
  _Quelle: docs/components/alert.md:67_
- **alert.text.2** ✅ „Fehler beim Speichern“ + „Bitte überprüfe deine Verbindung.“ · ❌ „Fehler“  
  _Quelle: docs/components/alert.md:68_

### alert · Barrierefreiheit

- **alert.a11y.1** `role="alert"` nur bei `isLive`, sonst keine Rolle.  
  _Quelle: docs/components/alert.md:72_
- **alert.a11y.2** Text mindestens 4.5:1, Icon mindestens 3:1 auf der Fläche.  
  _Quelle: docs/components/alert.md:73_
- **alert.a11y.3** Die Bedeutung steht immer auch im Text, nicht nur in Farbe und Icon.  
  _Quelle: docs/components/alert.md:74_

### alert · Do / Don't

- **alert.do.1** ✅ **Do:** `isLive` aus für Hinweise, die schon beim Laden dastehen  
  _Quelle: docs/components/alert.md:87_
- **alert.do.2** ❌ **Don't:** einen Alert für jeden kleinen Hinweis  
  _Quelle: docs/components/alert.md:88_

### button · Button, Link oder Link Button?

- **button.wahl.1** **Button** · Wofür: tut etwas auf der Seite: absenden, speichern, Dialog öffnen · Element: `<button>` · Beispiel: „Absenden“, „Abbrechen“  
  _Quelle: docs/components/button.md:38_
- **button.wahl.2** **Link** · Wofür: führt woanders hin: andere Seite, andere URL, Anker · Element: `<a href>` im Text · Beispiel: „mehr zu den Beiträgen“  
  _Quelle: docs/components/button.md:39_
- **button.wahl.3** **Link Button** · Wofür: führt woanders hin, sieht aber aus wie ein Button · Element: `<a href>` mit Button-Look · Beispiel: „Jetzt starten“ → Startseite eines Angebots  
  _Quelle: docs/components/button.md:40_
- **button.wahl.4** **Faustregel:** Wenn man es in einem neuen Tab öffnen können soll, ist es ein Link.  
  _Quelle: docs/components/button.md:42_
- **button.wahl.5** Das ist mehr als Optik: Ein Screenreader sagt „Link“ oder „Schalter“, ein Link reagiert nur auf Enter, ein Button auf Enter und Leertaste, und nur ein Link lässt sich in einem neuen Tab öffnen.  
  _Quelle: docs/components/button.md:44_

### button · Barrierefreiheit

- **button.a11y.1** Sichtbarer Fokus bei Tastaturbedienung (`:focus-visible`).  
  _Quelle: docs/components/button.md:101_
- **button.a11y.2** Kontrast der Beschriftung immer mindestens 4.5:1, in allen Gewichtungen und Größen. Weiß auf Coral 600 erreicht 4.53:1, `text.accent2` auf Weiß 5.17:1.  
  _Quelle: docs/components/button.md:102_
- **button.a11y.3** `aria-disabled="true"` statt `disabled`, wenn der Button fokussierbar bleiben soll (z. B. um zu erklären, warum er nicht geht).  
  _Quelle: docs/components/button.md:103_

### button · Do / Don't

- **button.do.1** ✅ Primary sparsam: in der Regel eine pro Section  
  _Quelle: docs/components/button.md:107_
- **button.do.2** ✅ S als Standard; L nur, wenn der Button allein in einer Section steht  
  _Quelle: docs/components/button.md:108_
- **button.do.3** ✅ Kurze, aktive Beschriftung („Änderungen speichern“, nicht „Hier klicken“)  
  _Quelle: docs/components/button.md:109_
- **button.do.4** ✅ Secondary/Tertiary für Nebenaktionen wie „Abbrechen“  
  _Quelle: docs/components/button.md:110_
- **button.do.5** ❌ `action.primary` (Coral) für Auswahl-Zustände – Zustände sind Sky  
  _Quelle: docs/components/button.md:111_
- **button.do.6** ❌ Mehrere Primary-Buttons nebeneinander  
  _Quelle: docs/components/button.md:112_
- **button.do.7** ❌ L neben anderen Controls oder in dichten Bereichen  
  _Quelle: docs/components/button.md:113_
- **button.do.8** ❌ Weißer Text auf Coral in normalem Gewicht  
  _Quelle: docs/components/button.md:114_

### card · Wann verwenden

- **card.wann.1** Inhalte sollen als Einheit erkennbar sein, z. B. ein Angebot, ein Formularabschnitt oder eine Zusammenfassung.  
  _Quelle: docs/components/card.md:24_
- **card.wann.2** Mehrere gleichartige Einheiten stehen nebeneinander, z. B. Artikel oder Projekte.  
  _Quelle: docs/components/card.md:25_

### card · Wann nicht verwenden

- **card.nicht.1** Situation: Nur Text ohne Zusammenhang zu anderen Inhalten · Stattdessen: Text direkt auf der Seite  
  _Quelle: docs/components/card.md:31_
- **card.nicht.2** Situation: Ein Hinweis oder eine Meldung · Stattdessen: [Alert](./alert.md)  
  _Quelle: docs/components/card.md:32_

### card · Inhalt & Microcopy

- **card.text.1** Titel kurz und eindeutig.  
  _Quelle: docs/components/card.md:81_
- **card.text.2** Aktionen im Footer sind standardmäßig Secondary Buttons, nicht Primary.  
  _Quelle: docs/components/card.md:82_

### card · Barrierefreiheit

- **card.a11y.1** Element `<div>`, als `<article>`, wenn der Inhalt für sich allein steht (z. B. ein Artikel in einer Liste).  
  _Quelle: docs/components/card.md:86_
- **card.a11y.2** Die Überschrift im Header passt in die Gliederung der Seite (`headingLevel`).  
  _Quelle: docs/components/card.md:87_
- **card.a11y.3** Text mindestens 4.5:1.  
  _Quelle: docs/components/card.md:88_

### card · Do / Don't

- **card.do.1** ✅ **Do:** Header und Footer nur, wenn sie gebraucht werden  
  _Quelle: docs/components/card.md:101_
- **card.do.2** ✅ **Do:** im Footer Secondary Buttons als Standard  
  _Quelle: docs/components/card.md:102_
- **card.do.3** ❌ **Don't:** Primary Buttons als Standard im Footer  
  _Quelle: docs/components/card.md:103_
- **card.do.4** ❌ **Don't:** die ganze Card klickbar machen und zusätzlich Buttons im Footer  
  _Quelle: docs/components/card.md:104_

### checkbox · Wann verwenden

- **checkbox.wann.1** Eine einzelne Zustimmung oder Einstellung, die erst mit dem Absenden gilt, z. B. „Newsletter abonnieren“.  
  _Quelle: docs/components/checkbox.md:24_
- **checkbox.wann.2** Mehrere Optionen, von denen beliebig viele gewählt werden dürfen.  
  _Quelle: docs/components/checkbox.md:25_

### checkbox · Wann nicht verwenden

- **checkbox.nicht.1** Situation: Genau eine Option aus einer Gruppe · Stattdessen: [Radio](./radio.md)  
  _Quelle: docs/components/checkbox.md:31_
- **checkbox.nicht.2** Situation: Die Einstellung wirkt sofort, ohne Absenden · Stattdessen: [Toggle](./toggle.md)  
  _Quelle: docs/components/checkbox.md:32_
- **checkbox.nicht.3** Situation: Mehr als ca. 7 Optionen · Stattdessen: [Select](./select.md) bzw. [Combobox](./combobox.md) mit Mehrfachauswahl  
  _Quelle: docs/components/checkbox.md:33_

### checkbox · Inhalt & Microcopy

- **checkbox.text.1** Das Label beschreibt, was beim Anhaken gilt: ✅ „Newsletter abonnieren“ · ❌ „Kein Newsletter“  
  _Quelle: docs/components/checkbox.md:77_

### checkbox · Barrierefreiheit

- **checkbox.a11y.1** Natives `<input type="checkbox">`, visuell versteckt, zusammen mit dem Label im `<label>`.  
  _Quelle: docs/components/checkbox.md:81_
- **checkbox.a11y.2** Rahmen der Box mindestens 3:1 (`border.input`), Label mindestens 4.5:1.  
  _Quelle: docs/components/checkbox.md:82_
- **checkbox.a11y.3** Fokusring sichtbar bei Tastaturbedienung.  
  _Quelle: docs/components/checkbox.md:83_

### checkbox · Do / Don't

- **checkbox.do.1** ✅ **Do:** Labels positiv formulieren  
  _Quelle: docs/components/checkbox.md:95_
- **checkbox.do.2** ❌ **Don't:** Checkbox für etwas, das sofort wirkt (dafür Toggle)  
  _Quelle: docs/components/checkbox.md:96_
- **checkbox.do.3** ❌ **Don't:** Coral für die Auswahl, Auswahl ist immer Sky  
  _Quelle: docs/components/checkbox.md:97_

### chip · Wann verwenden

- **chip.wann.1** Nutzer grenzen eine Liste oder Übersicht mit einem oder mehreren Filtern ein.  
  _Quelle: docs/components/chip.md:24_

### chip · Wann nicht verwenden

- **chip.nicht.1** Situation: Genau eine von wenigen Optionen ist gewählt · Stattdessen: Segmented Control  
  _Quelle: docs/components/chip.md:30_
- **chip.nicht.2** Situation: Eine Aktion wird ausgelöst · Stattdessen: [Button](./button.md)  
  _Quelle: docs/components/chip.md:31_
- **chip.nicht.3** Situation: Nur eine Kategorie wird angezeigt · Stattdessen: [Flag](./flag.md)  
  _Quelle: docs/components/chip.md:32_

### chip · Inhalt & Microcopy

- **chip.text.1** Ein bis zwei Wörter, der Name der Kategorie: ✅ „Entwicklung“ · ❌ „Nur Entwicklung anzeigen“  
  _Quelle: docs/components/chip.md:74_

### chip · Barrierefreiheit

- **chip.a11y.1** Element `<button>` mit `aria-pressed="true"` bzw. `"false"`. Der Screenreader sagt „Schalter, Entwicklung, gedrückt“.  
  _Quelle: docs/components/chip.md:78_
- **chip.a11y.2** Auswahl wird nie nur über Farbe gezeigt, sondern zusätzlich mit Häkchen und fetter Schrift.  
  _Quelle: docs/components/chip.md:79_
- **chip.a11y.3** Text mindestens 4.5:1.  
  _Quelle: docs/components/chip.md:80_

### chip · Do / Don't

- **chip.do.1** ✅ **Do:** Filter Chips in Sky, wie alle Auswahl-Zustände  
  _Quelle: docs/components/chip.md:93_
- **chip.do.2** ❌ **Don't:** Coral (`action.primary`) für ausgewählte Chips  
  _Quelle: docs/components/chip.md:94_

### form-field · Wann verwenden

- **form-field.wann.1** Nutzer geben einen **freien, einzeiligen Wert** ein, den das System nicht vorgeben kann, z. B. Name, E-Mail-Adresse, Kundennummer.  
  _Quelle: docs/components/form-field.md:24_
- **form-field.wann.2** Die Eingabe hat ein bekanntes Format, das sich mit einem Hilfetext erklären lässt, z. B. „name@beispiel.de“.  
  _Quelle: docs/components/form-field.md:25_

### form-field · Wann nicht verwenden

- **form-field.nicht.1** Situation: Nutzer wählen aus einer vorgegebenen Liste mit bis zu ca. 15 Optionen · Stattdessen: [Select](select.md)  
  _Quelle: docs/components/form-field.md:31_
- **form-field.nicht.2** Situation: Nutzer wählen aus mehr als ca. 15 Optionen · Stattdessen: [Combobox](combobox.md)  
  _Quelle: docs/components/form-field.md:32_
- **form-field.nicht.3** Situation: Eine einzelne Ja/Nein- bzw. An/Aus-Entscheidung · Stattdessen: Checkbox oder Switch  
  _Quelle: docs/components/form-field.md:33_
- **form-field.nicht.4** Situation: Längere, mehrzeilige Texte, z. B. eine Nachricht · Stattdessen: Textarea (eigene Komponente)  
  _Quelle: docs/components/form-field.md:34_
- **form-field.nicht.5** Situation: Der Wert soll nur angezeigt, nicht bearbeitet werden · Stattdessen: Display Field  
  _Quelle: docs/components/form-field.md:35_

### form-field · Formular-Raster

- **form-field.raster.1** Mehrere Felder stehen in einem Raster aus sechs Spalten (`.form-grid`, Abstand `space.gap.fields`, höchstens `size.field.max` breit). Jedes Feld ist so breit, wie sein Inhalt es braucht:  
  _Quelle: docs/components/form-field.md:84_
- **form-field.raster.2** Breite: voll (Standard) · Klasse: – · Spalten: 6 · Beispiele: Straße, E-Mail, Nachricht  
  _Quelle: docs/components/form-field.md:88_
- **form-field.raster.3** Breite: halb · Klasse: `.form-grid__item--half` · Spalten: 3 · Beispiele: Vorname / Nachname, Telefon  
  _Quelle: docs/components/form-field.md:89_
- **form-field.raster.4** Breite: zwei Drittel · Klasse: `.form-grid__item--two-thirds` · Spalten: 4 · Beispiele: Ort neben der PLZ  
  _Quelle: docs/components/form-field.md:90_
- **form-field.raster.5** Breite: ein Drittel · Klasse: `.form-grid__item--third` · Spalten: 2 · Beispiele: PLZ, Hausnummer  
  _Quelle: docs/components/form-field.md:91_
- **form-field.raster.6** Bis 768 px Breite stehen alle Felder untereinander in voller Breite. Das Raster gilt genauso für Select, Combobox und Auswahlgruppen.  
  _Quelle: docs/components/form-field.md:93_

### form-field · Inhalt & Microcopy

- **form-field.text.1** **Label:** kurz und eindeutig, z. B. „E-Mail-Adresse“, „Vorname“  
  _Quelle: docs/components/form-field.md:97_
- **form-field.text.2** **Hilfetext:** erklärt Format oder Zweck, z. B. „name@beispiel.de“ oder „Nur für Rückfragen zu deiner Buchung“  
  _Quelle: docs/components/form-field.md:98_
- **form-field.text.3** **Platzhalter:** nur als Beispiel, nie statt Label oder Hilfetext  
  _Quelle: docs/components/form-field.md:99_
- **form-field.text.4** **Fehlermeldung:** sagt, was zu tun ist, z. B. „Gib eine E-Mail-Adresse im Format name@beispiel.de ein“  
  _Quelle: docs/components/form-field.md:100_

### form-field · Barrierefreiheit

- **form-field.a11y.1** **Semantik:** natives `<input>` mit passendem `type` (`email`, `tel`, `text` …) und `autocomplete`, damit Browser und Passwortmanager ausfüllen können  
  _Quelle: docs/components/form-field.md:104_
- **form-field.a11y.2** **Name:** Jedes Feld hat ein sichtbares `<label for>`. Ein Platzhalter ersetzt das Label nie.  
  _Quelle: docs/components/form-field.md:105_
- **form-field.a11y.3** **Beschreibung:** Der Hilfetext, bei `invalid` stattdessen die Fehlermeldung, ist per `aria-describedby` mit dem Feld verknüpft und wird nach dem Label vorgelesen. Bei `invalid` zeigt `aria-describedby` nur auf die Fehlermeldung, und das Feld trägt `aria-invalid="true"`.  
  _Quelle: docs/components/form-field.md:106_
- **form-field.a11y.4** **Kontrast:** Der Rahmen erreicht mit `border.input` mindestens 3:1 gegen `bg.default`, `bg.variant` und `surface.*` (WCAG 1.4.11), damit das Feld als Feld erkennbar ist.  
  _Quelle: docs/components/form-field.md:107_
- **form-field.a11y.5** **Fehler** werden nie nur über die Farbe gezeigt, sondern immer zusätzlich mit Text.  
  _Quelle: docs/components/form-field.md:108_
- **form-field.a11y.6** **Lesereihenfolge:** 1. Label, 2. Wert oder Platzhalter, 3. Hilfetext oder (bei `invalid`) Fehlermeldung  
  _Quelle: docs/components/form-field.md:109_
- **form-field.a11y.7** **Tastatur:** `Tab` setzt den Fokus ins Feld bzw. zum nächsten Element. Weitere Tasten verhalten sich wie in jedem Textfeld.  
  _Quelle: docs/components/form-field.md:110_

### form-field · Do / Don't

- **form-field.do.1** ✅ **Do:** Ein kurzes, eindeutiges Label über dem Feld verwenden.  
  _Quelle: docs/components/form-field.md:136_
- **form-field.do.2** ✅ **Do:** Einen Hilfetext für Format-Hinweise nutzen, z. B. „name@beispiel.de“.  
  _Quelle: docs/components/form-field.md:137_
- **form-field.do.3** ✅ **Do:** Felder in einer Reihe an der Unterkante ausrichten (`align-items: end`).  
  _Quelle: docs/components/form-field.md:138_
- **form-field.do.4** ❌ **Don't:** Einen Platzhalter statt eines Labels verwenden. Er verschwindet bei der Eingabe. Stattdessen: Label über dem Feld.  
  _Quelle: docs/components/form-field.md:139_
- **form-field.do.5** ❌ **Don't:** Einen Fehler nur rot markieren. Stattdessen: Fehlermeldung mit Text unter dem Feld.  
  _Quelle: docs/components/form-field.md:140_
- **form-field.do.6** ❌ **Don't:** Felder auf Desktop über die volle Inhaltsbreite ziehen. Stattdessen: Breite durch `size.field.max` begrenzen.  
  _Quelle: docs/components/form-field.md:141_
- **form-field.do.7** ❌ **Don't:** Felder mit `z-index` oder negativen Abständen ausrichten. Stattdessen: `align-items: end` im Container.  
  _Quelle: docs/components/form-field.md:142_

### header · Wann verwenden

- **header.wann.1** Als Hauptnavigation einer Website mit wenigen Seiten.  
  _Quelle: docs/components/header.md:24_

### header · Wann nicht verwenden

- **header.nicht.1** Situation: Anwendung mit vielen Bereichen und Unterseiten · Stattdessen: [Sidebar](./sidebar.md)  
  _Quelle: docs/components/header.md:30_

### header · Inhalt & Microcopy

- **header.text.1** Höchstens sechs Punkte, je ein bis zwei Wörter. ✅ „Angebot“ · ❌ „Unser Angebot für Sie“  
  _Quelle: docs/components/header.md:66_

### header · Barrierefreiheit

- **header.a11y.1** `<header>` mit `<nav aria-label="Hauptnavigation">`, aktuelle Seite mit `aria-current="page"`.  
  _Quelle: docs/components/header.md:70_
- **header.a11y.2** Text mindestens 4.5:1, Unterstrich mindestens 3:1.  
  _Quelle: docs/components/header.md:71_

### header · Do / Don't

- **header.do.1** ✅ **Do:** die aktuelle Seite immer markieren  
  _Quelle: docs/components/header.md:83_
- **header.do.2** ❌ **Don't:** Buttons für Aktionen in die Navigation mischen  
  _Quelle: docs/components/header.md:84_

### link-button · Wann verwenden

- **link-button.wann.1** Ein prominenter Verweis auf eine andere Seite, URL oder einen Anker soll so viel Gewicht haben wie ein Button.  
  _Quelle: docs/components/link-button.md:24_
- **link-button.wann.2** Nutzer sollen das Ziel auch in einem neuen Tab öffnen können.  
  _Quelle: docs/components/link-button.md:25_

### link-button · Wann nicht verwenden

- **link-button.nicht.1** Situation: Etwas passiert auf der Seite: absenden, speichern, Dialog öffnen · Stattdessen: [Button](./button.md)  
  _Quelle: docs/components/link-button.md:31_
- **link-button.nicht.2** Situation: Verweis im Fließtext · Stattdessen: Textlink (immer unterstrichen)  
  _Quelle: docs/components/link-button.md:32_
- **link-button.nicht.3** Situation: Ein Zustand wird gezeigt, z. B. ein aktiver Filter · Stattdessen: Filter Chip oder Segmented Control  
  _Quelle: docs/components/link-button.md:33_
- **link-button.nicht.4** **Faustregel:** Wenn man es in einem neuen Tab öffnen können soll, ist es ein Link.  
  _Quelle: docs/components/link-button.md:35_

### link-button · Inhalt & Microcopy

- **link-button.text.1** Die Beschriftung nennt das Ziel oder was dort passiert: ✅ „Alle Beiträge ansehen“ · ❌ „Hier klicken“, „Mehr“  
  _Quelle: docs/components/link-button.md:83_

### link-button · Barrierefreiheit

- **link-button.a11y.1** Element `<a href>`, ein Screenreader sagt „Link“.  
  _Quelle: docs/components/link-button.md:87_
- **link-button.a11y.2** Bei `isExternal` ist das Icon `aria-hidden`; der Hinweis „(öffnet in neuem Tab)“ steht als visuell versteckter Text im Link.  
  _Quelle: docs/components/link-button.md:88_
- **link-button.a11y.3** Reagiert nur auf Enter, nicht auf die Leertaste.  
  _Quelle: docs/components/link-button.md:89_
- **link-button.a11y.4** Beschriftung immer mindestens 4.5:1 Kontrast.  
  _Quelle: docs/components/link-button.md:90_

### link-button · Do / Don't

- **link-button.do.1** ✅ **Do:** Link Button für Navigation, Button für Aktionen  
  _Quelle: docs/components/link-button.md:102_
- **link-button.do.2** ❌ **Don't:** `<a>` ohne `href` oder mit `href="#"` als Button-Ersatz  
  _Quelle: docs/components/link-button.md:103_

### toggle · Wann verwenden

- **toggle.wann.1** Eine Einstellung an oder aus, die ohne Speichern sofort gilt.  
  _Quelle: docs/components/toggle.md:24_

### toggle · Wann nicht verwenden

- **toggle.nicht.1** Situation: Die Auswahl gilt erst mit dem Absenden · Stattdessen: [Checkbox](./checkbox.md)  
  _Quelle: docs/components/toggle.md:30_
- **toggle.nicht.2** Situation: Mehr als zwei Zustände · Stattdessen: [Radio](./radio.md) oder Segmented Control  
  _Quelle: docs/components/toggle.md:31_

### toggle · Inhalt & Microcopy

- **toggle.text.1** Das Label nennt die Einstellung, nicht den Zustand: ✅ „Benachrichtigungen“ · ❌ „Benachrichtigungen an“  
  _Quelle: docs/components/toggle.md:74_

### toggle · Barrierefreiheit

- **toggle.a11y.1** `<input type="checkbox" role="switch">`, visuell versteckt, im `<label>`. Der Screenreader sagt „Schalter, an“ bzw. „aus“.  
  _Quelle: docs/components/toggle.md:78_
- **toggle.a11y.2** Label mindestens 4.5:1, Schiene mindestens 3:1 in beiden Zuständen.  
  _Quelle: docs/components/toggle.md:79_

### toggle · Do / Don't

- **toggle.do.1** ✅ **Do:** nur für Einstellungen, die sofort wirken  
  _Quelle: docs/components/toggle.md:91_
- **toggle.do.2** ❌ **Don't:** Toggle in Formularen mit „Speichern“-Button  
  _Quelle: docs/components/toggle.md:92_

## Auszug der Seite

Überschriften, Bereiche, Components, Buttons, Links, Formularfelder, Dialoge und Bilder, eingerückt nach Verschachtelung. Jedes Element hat eine Nummer (`#12`), bei mehrzeiligem HTML auch die Zeile im Quelltext. In Formularen, Dialogen, Hinweisen und Karten stehen kurze Texte mit dabei (Microcopy).

```
#1 Z.62 <header class="site-header">
  #2 Z.65 <a class="site-header__logo" href="#"> „UXSchmiede“
  #3 Z.67 <nav class="site-header__nav" aria-label="Hauptnavigation">
    #4 Z.68 <a class="site-header__nav-item site-header__nav-item--current" href="#" aria-current="page"> „Start“
    #5 Z.69 <a class="site-header__nav-item" href="#"> „Leistungen“
    #6 Z.70 <a class="site-header__nav-item" href="#"> „Arbeiten“
    #7 Z.71 <a class="site-header__nav-item" href="#"> „Kontakt“
#8 Z.76 <main class="page">
  #9 Z.78 <h1> „Your Heading is here“
  #10 Z.79 <a href="#"> „Leitfaden“
  #11 Z.81 <button class="button button--primary button--m"> „Termin anfragen“
  #12 Z.82 <a class="link-button link-button--m" href="#"> „Alle Leistungen ansehen“
  #13 Z.83 <button class="button button--tertiary button--m"> „Abbrechen“
  #14 Z.86 <section class="section">
    #15 Z.87 <h2 class="caption"> „Farben“
  #16 Z.99 <section class="section grid">
    #17 Z.101 <h2 class="caption"> „Formular“
    #18 Z.102 <form class="form-grid">
      #19 Z.103 <div class="form-field">
        #20 Z.104 <label class="form-field__label" for="n"> „Name“
        #21 Z.105 <input class="form-field__input" id="n" type="text" autocomplete="name">
      #22 Z.107 <div class="form-field">
        #23 Z.108 <label class="form-field__label" for="e"> „E-Mail“
        #24 Z.109 <input class="form-field__input" id="e" type="email" aria-describedby="e-help" autocomplete="email">
        #25 Z.110 <p class="form-field__helper" id="e-help"> „Im Format name@firma.de“
      #26 Z.112 <label class="checkbox"> „Newsletter abonnieren“
      #27 Z.117 <label class="checkbox"> „Erinnerung per Mail“
      #28 Z.122 <button class="button button--primary button--m"> „Absenden“
    #29 Z.126 <h2 class="caption"> „Auswahl“
    #30 Z.127 <label class="toggle"> „Beispieltexte anzeigen“
    #31 Z.133 <button class="chip chip--selected" aria-pressed="true"> „Alle“
    #32 Z.134 <button class="chip" aria-pressed="false"> „Research“
    #33 Z.135 <button class="chip" aria-pressed="false"> „Workshops“
    #34 Z.137 <div class="card">
      #35 Z.138 <h3 class="card__title"> „Topologic“
      #36 Z.139 <p> „Eine Karte auf Creme, Ecken 8 px, enger Innenabstand.“
      #37 Z.140 <button class="button button--secondary button--s"> „Ansehen“
    #38 Z.142 <div class="alert alert--danger">
      #39 Z.143 <p class="alert__title"> „Fehler beim Senden“
      #40 Z.144 <p class="alert__body"> „Die Nachricht ist nicht angekommen. Bitte versuch es in ein paar Minuten noch einmal.“
```
