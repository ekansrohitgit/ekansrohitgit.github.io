# Rohit Kumar · Portfolio

Liquid glass portfolio. Plain HTML, CSS and JavaScript. No build step, no frameworks, no backend.

## Structure
```
index.html          page content
css/style.css       all styling (theme tokens at the top)
js/main.js          theme switch, cursor light, scroll reveal, contact button
assets/rohit.jpg    your photo (replace with a new one, same name)
assets/og.jpg       image shown when the link is shared (1200x630)
assets/favicon.svg  browser tab icon
```

## Run locally
Open `index.html` in a browser, or run `python -m http.server` in this folder and visit http://localhost:8000

## Edit
- Text and projects: `index.html`
- Colours: the `--b1` to `--b4` variables at the top of `css/style.css`
- Social links and email: the Contact section in `index.html`

## Deploy free (GitHub Pages)
1. Create a public repo named `ekansrohitgit.github.io`
2. Upload every file and folder from here (keep the structure)
3. Settings > Pages > Deploy from a branch > `main` / root
4. Live at https://ekansrohitgit.github.io

If you use a different repo name or a custom domain, update the `canonical`, `og:url` and `og:image` links in the `<head>` of `index.html`.
