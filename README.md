# Corpus Iuris Antiquum: Gratian's Decretum and the law of Spain (version 1)

A static legal portal in the style of a government law site: a contents tree on the left, the text in the page, numbered provisions with their own links, and a search engine. No server and no build step.

## What changed from the earlier layout
- **No pop-up reader.** Every work, section and provision is an ordinary page address (for example `#/w/siete-partidas/p2-t12/p3`).
- **One structure for every work:** part (book) → title or section → numbered provision (ley, artículo, canon, capítulo). The tree on the left follows it.
- **Search:** one box searches all works, or one work. Accents are ignored, u/v and i/j count as the same letter, all words must appear in the same provision, "quotation marks" find a phrase, and `word*` matches any ending. Results open at the provision with the words highlighted. A word index is built in advance (`data/search`), so searching downloads only the pages that match.
- **Study tools:** save provisions with the star (kept in your browser, see **Saved**), change the text size, show the source page numbers, print any section, day/night theme, and `/` to jump to the search box.
- **Corrected text:** the scanned works were cleaned automatically (about 4,400 corrections). The list of changes is in `data/corrections.tsv`.

## Contents
| Group | Works with text now | Language |
|---|---|---|
| Canon Law | Decretum Gratiani (Pars I, II and III) | Latin |
| Spanish Tradition | Siete Partidas, Leyes de Toro, Ordenamiento de Alcalá, Leyes de Burgos, Nueva Recopilación, Leyes Nuevas, Recopilación de Indias, Penal Code 1870, Civil Code (consolidated) | Castilian |

Four Spanish works are placeholders in version 1: Liber Iudiciorum (Latin), Fuero Real, Novísima Recopilación and Patronato Real. The **Pending** page lists them with other open items.

## Start a fresh GitHub site
1. Create a **new public repository** (e.g. `corpus-iuris`, or `YOUR-USERNAME.github.io`).
2. Unzip this package. In the repository choose **Add file → Upload files** and drag in everything inside the `corpus-iuris-site` folder (`index.html`, `README.md`, `LICENSES.md` and the `data`, `fonts` and `tools` folders). The package has about 70 files. If the browser stops you, upload `data/texts` and `data/search` in separate batches.
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save.** After 1-2 minutes the site is at `https://YOUR-USERNAME.github.io/corpus-iuris/`.

Opening `index.html` directly from your computer will not work (browsers block loading the data files). Use GitHub Pages, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Known limits (please read)
- **The scanned works are machine-corrected, not proofread.** They are the Partidas, Alcalá, Nueva Recopilación, Indias and the Penal Code. The program fixes spacing, joins split words and corrects clear single-letter errors, but it misses errors and can introduce a few. Notes printed at the foot of the original pages may still be mixed into the text. Check any passage against the scan before quoting it.
- **Provision numbers in the scanned works are rebuilt from the printed headings.** Where a heading was damaged, the number is inferred from the order, so a few provisions may be misnumbered or missing (for example, about 5,400 of the 6,377 laws of the Indias were found). Some titles are merged and shown as a range, such as "Títulos 3–5". The Penal Code article numbers are the least reliable.
- **Left out:** the BOE/RAH modern studies and front matter, the editors' prologues, and the general index of the Indias volume III.
- **Civil Code:** this is the current consolidated text with amendments, not the original 1889 wording.
- **Decretum:** a clean Latin transcription; palea markers are not separated yet. Confirm the transcription site's terms (www.internetsv.info).
- **Leyes de Toro:** the owner says it transcribes the 1544 Salamanca edition (Juan de Junta) digitised by the Robbins Collection, but the file uses modernised spelling and its headings were added by its preparer.
- **Rights:** see `LICENSES.md`, especially the note on the BOE reprints.

## Data format
- `data/site.json`: the groups (order of works) and the glossary. `data/placeholders.json`: the Pending list.
- `data/texts/<id>.json`: one metadata file per work (title, date, kind, status, lang, summary, notes, source, and the parts and sections with their file numbers).
- `data/texts/<id>.c1.json`, `.c2.json` ...: the text, in files of about 1.3 MB. Each section is a list of provisions `{"n":"Ley 3","b":[blocks]}`. Block kinds: `p` paragraph, `r` rubric, `h` heading, `d` dictum, `k` canon heading, `pg` source page marker.
- `data/index.json` and `data/search/<id>.json`: **generated** by `node tools/build-index.mjs` (Node 18 or newer). Rebuild them after any change to the texts and upload them too.
- `data/corrections.tsv`: every automatic correction (before, after, count).

## Adding or changing texts
Easiest: give Claude the zip and the new file, and upload the new zip it returns. By hand: add the files, list the id in `data/site.json`, run `node tools/build-index.mjs`, and upload the changed files.

## Copyright rule
Only public-domain editions and official legislation. When a source is not free, add a placeholder to `data/placeholders.json`.
