# UXSchmiede

Brand der UXSchmiede auf dem AgentSchmiede Design System (Core als Submodule `brand/design-system`).

```
brand/design-system/        Core (Submodule, nicht anfassen)
brand/themes/uxschmiede/    Theme: tokens.json, fonts.css, build.mjs → branding.css
index.html                  Vorschau: Farben, Schrift, Komponenten
```

## Einrichten

```bash
git clone --recurse-submodules git@github.com:AgentSchmiede/UXSchmiede.git
cd UXSchmiede/brand/themes/uxschmiede
npm install
npm run build   # tokens.json → branding.css
npm run check   # gegen den Core: Tokens, Skalen, Kontraste
```

Vorschau: `index.html` über einen lokalen Server öffnen, z. B. `python3 -m http.server` im Repo-Ordner.

## Figma-Plugin

Das Plugin baut Variablen und Komponenten der UXSchmiede in Figma (Ablauf: `brand/design-system/docs/figma-plugin.md`).

- **Neuer Stand ohne Download:** Das installierte Plugin lädt beim Start den neuesten Bauplan (`data.json` auf dem Branch `figma-data`). Ein neues Zip braucht es nur, wenn das Plugin es selbst meldet.
- **Aktuelle Fassung (Zip):** [uxschmiede-figma-plugin.zip](https://github.com/AgentSchmiede/uxSchmiede/releases/latest/download/uxschmiede-figma-plugin.zip). GitHub baut sie bei jeder Änderung an `tokens.json` oder am Core neu (`.github/workflows/figma-plugin.yml`) und legt ein Release an.
- **Lokal bauen:** in `brand/themes/uxschmiede` `npm run figma` → `figma-plugin/`.
- Das Workflow braucht das Secret `DESIGN_SYSTEM_TOKEN` (Lesezugriff auf das private Repo `AgentSchmiede/designSystem`).

## Stil

| Rolle | Wert | Token |
|---|---|---|
| Karten | `#FBF9F6` | `color.neutral.light.0` → `surface.default` |
| Helle Variante | `#F7F2EA` | `color.neutral.light.50` |
| Seite (Sand) | `#EADFCD` | `color.neutral.light.100` → `bg.default` |
| Primary (Gelb) | `#EEFEAA` | `color.accent1.50` → `action.primary.none` |
| Grau | `#7B868B` | `color.neutral.light.500` |
| Gedämpft | `#4A5255` | `color.neutral.dark.500` → `text.muted` |
| Ink | `#161819` | `color.neutral.dark.900` → `text.default` |
| Überschriften, Text | DM Sans | `font.family.heading`, `font.family.body` |
| Captions (Versalien) | Inria Sans | `font.family.caption` |

- **Nur hell** (`$extensions.ds.schemes: ["light"]`).
- **Primary-Button:** Gelb mit Ink-Schrift (16:1) und Ink-Rahmen (`color.action.primary.border`). Hover `#D4EB45`, gedrückt `#BDD233`. Die Skala ist kräftig gesättigt (`--chroma max`), damit Hover und gedrückt nicht grau-oliv wirken.
- **Kantig:** Karten und Flächen 8 px Radius, Cards mit 8 px Innenabstand und Abstand (`space.inset.card`, `space.gap.card`).
- **Links, Fokus:** Ink, Links unterstrichen.
- **Auswahl** (Toggle an, Checkbox, Chips): Grau-Blau.
- **Skalen** Gelb und Grau-Blau stammen aus dem Generator des Core (`node ../../design-system/scripts/ramp.mjs '#EEFEAA' --chroma max`), nicht von Hand.
- **Angepasst für Kontrast:** Der Rahmen von Eingabefeldern ist `#70787C`, weil `#7B868B` auf Sand nur 2.8:1 hat. Fehlertext ist `#A3172F`, weil das Rot des Core auf Sand nur 4.3:1 hat.

Schriften: DM Sans und Inria Sans, SIL Open Font License, selbst gehostet (`brand/themes/uxschmiede/assets/fonts/`).
