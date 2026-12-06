# Distinct Contracting

Landing page for **Distinct Contracting** (Distinct Contracting LLC): Starter $497, Growth $1,250 and Premium from $2,500 flat-fee marketing packages.

Live: https://www.distinctcontract.com/ (GitHub Pages; keep the `CNAME` file, HTTPS is enforced).

## Stack

Plain HTML, CSS and vanilla JavaScript. No build step, no runtime dependencies. Inter Tight and Instrument Serif are self-hosted under the SIL Open Font License (see `fonts/`).

- `index.html`: home page, including JSON-LD for the studio and three offers
- `services.html` and `services.css`: services, à la carte menu, one-time tiers, package comparison and monthly plans
- `styles.css`: shared "Clear Studio" design system (warm paper, ink, one blue accent, dark panels) used by every page
- `main.js`: shared behavior for every page: mobile nav focus trap, mobile action bar, FAQ accordion, quote form
- `img/`: WebP and AVIF images. Studio samples are labeled on the page as "Studio sample, not client work"
- `privacy.html` and `terms.html`: short, plain-language legal pages
- Motion is CSS only and is switched off by `prefers-reduced-motion`

## Quote form

The form posts (form-encoded `fetch`, no preflight) to the Google Apps Script web app set in `#quote-form[data-endpoint]`. The script (source and setup steps: `/workspace/quote-form/Code.gs`, owner service@skateid.com, deployed as "DC Quote Form") appends a row to the Sheet "Distinct Contracting - Quote Requests" and emails info@distinctcontract.com. If `data-endpoint` is empty the page falls back to a prefilled `mailto:`; if the request fails the page shows an error with a mailto link.

## Local preview

```bash
python3 -m http.server 8080
```
