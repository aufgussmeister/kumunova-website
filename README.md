# Sito Kumunova

Sito statico: HTML, CSS e JavaScript, senza installazioni né compilazione.

## Vederlo sul computer

Apri `index.html` nel browser.

## Pubblicarlo con GitHub Pages

1. Nel repository apri **Settings → Pages**.
2. In **Source** scegli **Deploy from a branch**, poi il ramo che contiene il sito e la cartella `/ (root)`.
3. Dopo qualche minuto l'indirizzo compare nella stessa pagina.

Il sito pubblicato è visibile a chiunque abbia l'indirizzo, anche quando il repository è privato. Con il piano gratuito GitHub Pages funziona solo da repository pubblici; da uno privato serve GitHub Pro o superiore.

## Dove cambiare le cose

| Che cosa | Dove |
| --- | --- |
| Testi | `index.html` |
| Rosso del marchio | `--brand` e `--brand-deep` in `css/style.css`, `COLORS.brand` in `js/scene.js`, `guide` in `js/figures.js`, `img/*.svg` |
| Parole sulle radici | `NODES` in `js/scene.js` |
| Logo e icone per social e documenti | `img/logo/`, `img/marchio*.svg`, `img/favicon.svg` |
| Schermate di Kumuframe (disegnate) e di Kumudesk (vere, in `render/kumudesk/`) | `render/schermate.html`, poi `node render/genera.js` (richiede Playwright) |
| Esempi per settore | sezione `settori` in `index.html` |
| Piattaforme nella chioma | `PADS` in `js/scene.js` |
| Aspetto e gesti delle due persone | `js/figures.js`, `GUIDE` e `CLIENT` in `js/scene.js` |

## Prima del lancio

- Aggiungere i contatti.
- Togliere le due scritte "Sito di prova" da `index.html` (menu e piè di pagina).
- Togliere la riga `robots` / `noindex` da `index.html`, che ora tiene il sito fuori dai motori di ricerca.

Il carattere Instrument Sans è incluso in `fonts/` (licenza SIL Open Font License 1.1) e non viene caricato da Google.
