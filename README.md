# Distinct Contracting

Landing page for **Distinct Contracting** (Distinct Contracting LLC): Starter $497, Growth $1,250 and Premium from $2,500 flat-fee marketing packages.

Live: https://www.distinctcontract.com/ (GitHub Pages; keep the `CNAME` file, HTTPS is enforced).

## Stack

Plain HTML, CSS and vanilla JavaScript. No build step, no runtime dependencies. Space Grotesk and JetBrains Mono are self-hosted under the SIL Open Font License (see `fonts/`).

- `index.html`: content and structure, including JSON-LD for the studio and three offers
- `styles.css`: design system (navy / cyan palette, blueprint grid, glass cards, HUD details)
- `main.js`: hero canvas mesh, word and scroll reveals (armed only after setup so content stays visible without JS), package comparison, FAQ accordion, deliverables showcase, mobile nav focus trap, quote form
- `privacy.html` and `terms.html`: short, plain-language legal pages
- `prefers-reduced-motion` disables animation and shows content statically

## Quote form

The form posts to Formspree when `#quote-form` has a `data-endpoint` attribute set to your form URL, for example `https://formspree.io/f/xxxxxxxx`. Leave `data-endpoint` empty until that form exists; the page then falls back to a prefilled `mailto:info@distinctcontract.com`, and the same mailto path is used if the Formspree request fails.

## Local preview

```bash
python3 -m http.server 8080
```
