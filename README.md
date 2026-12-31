# LabKit

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_LabKit-2ea44f?style=for-the-badge)](https://kind3rok.github.io/LabKit/)

Check a Word report against your department’s formatting rules, review the differences and download a corrected copy. LabKit runs in the browser and leaves the original document unchanged.

**Version 0.2 · Russian interface · HTML, CSS and JavaScript**

## Try it in under a minute

1. Download the repository as a ZIP, extract it and open `index.html` in a recent Chrome or Safari. No server or installation is required.
2. Select **Попробовать на примере** to load a sample report about electrical resistance.
3. Open **До и после** to compare paragraph formatting. Clear any changes you want to skip.
4. Choose **Скачать копию** for a new DOCX or **Скачать отчёт TXT** for the review notes.

## What it checks

| Area | Behavior |
| --- | --- |
| Body text | Compare font, size, spacing, first-line indent and alignment. Review repeated spaces separately. |
| Page layout | Compare margins by section. A margin change applies to the entire section, including its cover page. |
| Document structure | Flag potential issues with headings, captions and page numbers for manual review. |
| Repeated assignments | Save a named formatting preset in the current browser. |

The default values are examples. Check your department’s guidelines before applying them.

## Scope and limitations

LabKit accepts unsigned, unprotected DOCX files up to 20 MB. It skips tables, lists and complex paragraphs. The preview approximates individual paragraphs and does not reproduce Word pagination. Review the exported copy in Word before submitting it.

## Implementation

The single HTML file includes the interface, a sample document and the JavaScript that reads the DOCX archive. LabKit uses browser APIs to decompress entries, inspect WordprocessingML and write the selected changes to a new archive. Documents are processed locally. Named presets use browser local storage.

## Checks

With Node.js 24+ installed, run `node --test tests/check.mjs` from the repository root. The tests check script syntax, read the embedded sample with LabKit’s own archive parser and verify its document checksum. They do not exercise the browser interface.
