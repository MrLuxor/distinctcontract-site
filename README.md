# Distinct Contract

Landing page for **Distinct Contract** (Distinct Contracting LLC): Starter $497, Growth $1,250 and Premium $2,500 flat-fee marketing packages.

Live: https://www.distinctcontract.com/ (GitHub Pages; keep the `CNAME` file, HTTPS is enforced).

## Stack

Plain HTML, CSS and vanilla JavaScript. No build step, no runtime dependencies (Space Grotesk and JetBrains Mono load from Google Fonts).

- `index.html`: content and structure
- `styles.css`: design system (navy / cyan palette, blueprint grid, glass cards, HUD details)
- `main.js`: hero canvas mesh, word and scroll reveals, package comparison, FAQ accordion, deliverables showcase, quote form (opens a prefilled `mailto:`; there is no backend)
- `prefers-reduced-motion` disables animation and shows content statically

## Local preview

```bash
python3 -m http.server 8080
```
