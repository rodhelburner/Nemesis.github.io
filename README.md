# Nemesis Order

The official institutional portal for the fictional Nemesis Order. This is a dependency-free static site and can be deployed directly to GitHub Pages.

## Pages

- `index.html` — headquarters, leadership, expandable hierarchy and searchable archives.
- `tribunal.html` — Tribunal charter, fictional case register, status filter and case-file dialogs.
- `styles.css` — shared responsive design system and page styles.
- `site.js` — navigation, reveal effects, archive search and Tribunal interactions.
- `assets/` — emblem and locally rendered architectural artwork.

## Editing content

Edit page copy and hierarchy entries directly in the HTML. Archive records are `.archive-item` elements with their title, category and description in `data-*` attributes. Tribunal examples are `.case-row` elements; keep each row's `data-*` values aligned with the case-file fields.

Tribunal entries are fictional examples limited to internal community rules and include due-process safeguards. Replace the illustrative entries with approved content before publishing real proceedings.

## Local preview

Open `index.html` directly, or serve the project with any static file server, for example:

```sh
python3 -m http.server 8000
```
