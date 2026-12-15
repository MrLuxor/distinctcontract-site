# Distinct Contracting

Website for **Distinct Contracting LLC**, a West Michigan residential developer. The company develops rental housing, holds an ownership interest in each property, and hires Walters Home Repair & Renovation of Holland as general contractor.

Live: https://www.distinctcontract.com/ (GitHub Pages; keep the `CNAME` file).

## Stack

Plain HTML, CSS, and vanilla JavaScript in the repository root. No build step. Inter Tight and Instrument Serif are self-hosted under the SIL Open Font License (see `fonts/`).

- `index.html` — home, including Organization JSON-LD
- `work.html` — representative construction and finish photographs
- `projects.html` — proposed communities and the renter priority list
- `about.html` — Sage Lewis and Walters
- `contact.html` — employer inquiries and an investor-inquiries line
- `styles.css` — the Clear Studio system (warm paper, ink, one blue accent, dark panels)
- `main.js` — mobile nav, FAQ, live waitlist counts, and both forms
- `data/projects.js` — the list of communities the forms offer
- `config.js` — the Google Apps Script web app URL (empty until setup)
- `waitlist/Code.gs` — the private sheet writer. Setup is in `SETUP.md`

Old marketing URLs (`packages.html`, `services.html`, `how-it-works.html`, `gallery.html`) redirect to the new site so existing links do not 404. GitHub Pages with `.nojekyll` cannot send an HTTP redirect, so those files use a meta refresh and `location.replace`.

## Waitlist

Signups are stored in a private Google Sheet. The public site shows only a count for each project. See `SETUP.md` for the one-time deploy. Until `config.js` has the web app URL, the form opens an email to info@distinctcontract.com instead of saving a row.

The Apps Script answers with counts only. It never returns names or emails. Employer inquiries go to a separate sheet tab and are not part of the public count.

## Add a project

1. Add `{ id, name }` to `data/projects.js`. The id is lowercase letters, numbers, and hyphens.
2. Copy the `<article class="project">` block in `projects.html`.
3. Put photographs in `assets/work/` and edit `assets/work/list.js`.

The script does not need a new deploy for a new id. The sheet stores the id, and the page counts rows for that id.

## Local preview

```bash
python3 -m http.server 8080
```
