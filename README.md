# Corpus Iuris Antiquum: Gratian's Decretum and the law of Spain

A static website (no server, no build step). Search, a table of contents of every work, full-text search, day/night themes.

## Two groups (switch with the tabs)
| Group | Works with text now | Language |
|---|---|---|
| Canon Law | Decretum Gratiani: Pars I (101 distinctiones), Pars II (36 causae, 163 quaestiones), Pars III (De consecratione) | Latin |
| Spanish Tradition | Siete Partidas, Ordenamiento de Alcalá, Leyes de Burgos, Nueva Recopilación (with Autos acordados), Leyes Nuevas, Recopilación de Indias, Penal Code 1870, Civil Code (consolidated) | Castilian |

Two Spanish works are placeholders because no file has been supplied yet: the Novísima Recopilación and the Patronato Real cédulas. The **Pending** tab lists them with other open items. The interface and all introductions are in English.

## Start a fresh GitHub site
1. Create a **new public repository** (e.g. `corpus-iuris`, or `YOUR-USERNAME.github.io`).
2. Unzip this package. In the repository choose **Add file → Upload files** and drag in everything inside the `corpus-iuris-site` folder (`index.html`, `README.md`, `LICENSES.md` and the `data`, `fonts` and `tools` folders). Commit. The package holds about 65 files; if the browser stops you, upload the `data/texts` folder in a second batch.
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save.** After 1-2 minutes the site is at `https://YOUR-USERNAME.github.io/corpus-iuris/`.

Opening `index.html` directly from your computer will not work (browsers block loading the data files). Use GitHub Pages, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## How to use
- **Library**: the group tabs filter the list. Click a work to see its summary, source, notes and contents.
- **Contents**: inside a work, click any title to read it, with Previous and Next buttons. Each section has its own link (`#codigo-civil-1889/l1-t2`).
- **Table of Contents** tab: every work opened into its parts and titles. Typing in the search box filters it.
- **Search**: the search box matches titles and headings. Under the results, the button **Search the full text of every work** scans all the texts (about 28 MB, so use it on Wi-Fi). Inside a work, **Find in this work** searches only that work and highlights the hits. Search ignores accents and treats u/v and i/j as the same letter, so "ius" finds *ivs*.
- **Pending**, **Glossary**, and a **Day / Night** button (night is dark red; the choice is remembered).
- Badges show each work's state: text entered or placeholder, and whether the text is uncorrected OCR, a clean transcription or a supplied transcription.

## Known limits (please read)
- **Most Spanish texts are uncorrected OCR** (Partidas, Fuero Real, Liber Iudiciorum, Alcalá, Nueva Recopilación, Indias, Penal Code). They contain recognition errors, and the notes printed at the foot of the original pages are mixed into the text. Page markers show the position in the source PDF. Check any passage against the scan before quoting it.
- **Some titles are merged.** Titles are found from the running heads of the pages. Where a head was not recognised, its pages sit under the previous title, and the label shows a range such as "Títulos 3–5". Nothing is dropped, but the title list is not complete.
- **Left out:** the BOE/RAH modern studies and front matter (including Pérez Martín's study of the Fuero Real), the 1807 editor's prologue, and the general index in the Indias volume III. The Alcalá text is cut into six-page blocks because its headings are too damaged to read.
- **Liber Iudiciorum:** this is Zeumer's critical edition (MGH, 1902). Most of the variant-reading apparatus is removed, but some remains in the text, and the Latin has OCR errors. Titles are found from the printed law numbers, so some are merged and shown as ranges ("Tituli 3–4"). The Euric fragments and later laws in the same volume are not included.
- **Leyes de Toro:** the text is a transcription in modernised spelling supplied by the site owner. Confirm who prepared it and under what terms.
- **Penal Code 1870:** the article numbers printed in the OCR are often wrong, so titles are located by their headings instead.
- **Civil Code:** this is the current consolidated text with amendments, not the original 1889 wording.
- **Decretum:** the Latin is a clean transcription, but palea and canon markers are not yet separated. The transcription's own terms (www.internetsv.info) must be confirmed.
- **Rights:** see `LICENSES.md`. Three works come from BOE reprints under a CC BY-NC-ND notice; the site uses only the historical text, but you should confirm that this fits the licence.

## Data format
- `data/site.json`: the groups (order of works) and the glossary.
- `data/texts/<id>.json`: one metadata file per work (title, date, kind, status, lang, summary, notes, source, and the list of parts and sections).
- `data/texts/<id>.c1.json`, `.c2.json` ...: the text itself, in files of about 1.5 MB. Each section is a list of blocks `["p", "text"]`. Block kinds: `p` paragraph, `h` heading, `d` dictum, `k` canon heading, `a` article (`["a","text","Artículo 5"]`), `pg` page marker.
- `data/placeholders.json`: the Pending list.
- `data/index.json`: the search index and contents, **generated** from the files above.

## Adding or changing texts
Easiest: give Claude the zip and the new file, and upload the new zip it returns. By hand: add the files, list the id in `data/site.json`, then run `node tools/build-index.mjs` (Node 18 or newer) and upload the changed files including `data/index.json`. Without Node, an out-of-date `index.json` is the only thing that can go wrong.

## Copyright rule
Only public-domain editions and official legislation. No modern critical editions, modern translations or editorial apparatus. When a source is not free, add a placeholder to `data/placeholders.json` and fill it in later.
