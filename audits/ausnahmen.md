# Bewusste Ausnahmen bei der Interface-Prüfung

`index.html` ist eine Vorschau des Themes, keine echte Seite. Diese Funde gehören zur Vorschau und werden nicht behoben.

| Datum | Regel | Stelle | Grund |
|---|---|---|---|
| 2026-12-16 | `chip.nicht.1` (Stufe 3) | Chips „Alle / Research / Workshops“ | Zeigt die Chip-Component, keine echte Auswahl. |
| 2026-12-16 | `link-button.do.2` (Stufe 3) | „Alle Leistungen ansehen“, `href="#"` | Platzhalter-Ziel wie in der Navigation der Vorschau. |
| 2026-12-16 | `B1-primitive` | Farbfelder (`.swatch__color`, `.swatch__label`) | Die Farbfelder zeigen absichtlich die Primitives. |
