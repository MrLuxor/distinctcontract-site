# Distinct Contract

Landing page for **Distinct Contract**: the $1,250 Business Growth Package, a premium flat-fee marketing suite for small businesses.

Live: https://www.distinctcontract.com/ (GitHub Pages; the `CNAME` file must stay in the repo).

## Stack

Plain HTML, CSS and vanilla JavaScript. No build step, no runtime dependencies (fonts load from Google Fonts).

- `index.html`: content and structure
- `styles.css`: design system, layout and motion styles
- `main.js`: preloader, word-split reveals, scroll reveals (IntersectionObserver), hero aurora canvas, parallax, cursor glow, magnetic buttons, price counter, deliverables showcase, FAQ accordion
- `prefers-reduced-motion` disables all of the above and shows the content statically

## Local preview

```bash
python3 -m http.server 8080
```
