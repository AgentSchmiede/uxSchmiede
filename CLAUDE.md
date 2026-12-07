# UXSchmiede

Brand der UXSchmiede auf dem AgentSchmiede Design System. Noch ohne Website, bisher Theme und Vorschau (`index.html`).

## Regeln
- GitHub nur mit Account AgentSchmiede. Eigener Branch je Arbeit, PR gegen `main`.
- Core als Submodule `brand/design-system` (AgentSchmiede/designSystem): nicht anfassen, nur auf eine Version (`vX.Y.Z`) wechseln. Ablauf: `brand/design-system/BRAND-SETUP.md`, Abschnitt „Wenn sich der Core ändert“.
- Design nur über Tokens aus `brand/themes/uxschmiede/branding.css`, keine Einzelwerte. Fehlt ein Token: in `tokens.json` anlegen, neue Tokens mit `"$extensions": { "ds": { "brandOnly": true } }` markieren.
- Farbskalen nur mit dem Generator des Core erzeugen.
- Text immer mindestens 4.5:1, Rahmen und Flächen mit Bedeutung 3:1. `npm run check` prüft das.
- Nur hell. Schriften selbst hosten, keine externen CDNs.
- Texte auf Deutsch, Code und Bezeichner auf Englisch.

## Befehle
- `brand/themes/uxschmiede/`: `npm run build` (→ `branding.css`), `npm run check`
