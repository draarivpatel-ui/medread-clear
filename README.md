# MedRead Clear

**MedRead Clear** is a privacy-first, offline-first lab-panel literacy and doctor-visit question preparation studio built for the Code for Humanity hackathon themes of healthcare literacy, education, and the web.

It helps students, families, patients, and caregivers read common lab results in plain language, see where a value sits inside a standard adult reference band, and turn flagged results into calm questions for a licensed clinician. The project was prepared for the global student hackathon submission deadline of January 15, 2027.

> **Educational literacy tool only — not medical advice or diagnosis.** Reference intervals vary by laboratory, age, sex, pregnancy status, medical history, and assay. Always use the reference range printed on the original lab report and discuss results with a qualified healthcare professional.

## Why it matters

Lab reports are often written for clinicians, not families. MedRead Clear makes the first pass less intimidating without sending sensitive health information to a server. It is designed as a literacy bridge: it explains what a marker generally measures, uses non-color badges in addition to color, and prepares people for a better conversation rather than telling them what a result means for their care.

## Features

- 100% static, zero-dependency, offline-first web app with no external CDNs, fonts, analytics, or network calls.
- Deterministic parser and reference-band engine for 18 common biomarkers across CBC, core CMP, and lipid panels.
- Unit conversion between mg/dL and mmol/L where clinically common or mathematically well-defined.
- Interactive SVG range bars with exact marker position, accessible labels, icons, and text status badges for colorblind accessibility.
- Four realistic de-identified educational sample panels.
- Doctor-visit question checklist generated only from flagged markers, with Markdown, JSON, copy, and print export.
- Bilingual English/Spanish glossary of common laboratory terms.
- High-contrast light and dark themes designed toward WCAG AAA contrast.
- Local-only privacy badge and transparent educational disclaimers throughout.
- Comprehensive Node.js test suite covering conversions, parsing, classification, glossary parity, deterministic question generation, samples, and exports.

## Quick start

No installation or build step is required.

```bash
# Run the deterministic engine tests
node --test

# Serve the folder locally, then open the printed localhost address in a browser
python3 -m http.server 8000
```

Any static file server works. The app itself makes no network requests; the local server only delivers the static files to the browser. Because the app uses browser-native ES modules, serving the folder is the most portable offline way to run it.

## Project structure

```text
.
├── index.html              # Offline app shell
├── styles.css              # High-contrast responsive themes and print styles
├── src/
│   ├── app.js              # Interactive studio UI, SVG rendering, exports, local state
│   ├── file_fallback.js    # Helpful file:// protocol guidance
│   └── lab_engine.js       # Deterministic parser, reference ranges, conversions, questions
├── tests/
│   └── lab_engine.test.mjs # Node test-runner suite
├── package.json            # ESM metadata and test script
└── .nojekyll               # Keep static hosting simple and literal
```

## Privacy model

All parsing, analysis, rendering, and export happen locally in the browser. There are no dependencies, remote assets, trackers, forms, service-worker cache syncs, or network requests. Lab text is kept in page memory only and is not persisted; only the theme preference is stored locally. Export files are generated locally and only leave the device if the user chooses to share them.

## Accessibility and inclusion

- Values are never communicated by color alone: every state has text, shape, icon, and screen-reader language.
- Range bars expose keyboard-readable text equivalents.
- Controls use native semantic HTML and visible focus states.
- Dark and light themes use high-contrast palettes.
- Print output uses a clean light document with the disclaimer and checklist.
- The glossary supports English and Spanish side-by-side use for families and care teams.

## Scope and safety boundaries

MedRead Clear intentionally does not diagnose disease, calculate risk scores, recommend medication, or interpret symptoms. It uses broad adult educational reference bands embedded in `src/lab_engine.js`; those bands are not a substitute for the reference intervals printed by the testing laboratory. Critical-looking values, symptoms, or urgent concerns should be handled through a clinician or emergency service, not through this app.

## Development

```bash
node --test
```

The app uses vanilla HTML, CSS, SVG, and JavaScript ES modules. There are no npm dependencies.

AI coding tools assisted with development and testing.

## Hackathon fit

- **Healthcare Literacy:** turns intimidating lab abbreviations and numbers into understandable language.
- **Education:** teaches what common markers measure and encourages evidence-informed questions.
- **Web:** demonstrates that a polished, accessible, privacy-preserving health literacy tool can run entirely as a local static web app.
