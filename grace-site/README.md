# Grace Shorter: personal site

A static site (Home, Mechanical, Software) served by a small Express server, ready for Railway.

```
server.js          Express server (serves /public, clean URLs, /health)
public/
  index.html       Home
  mechanical.html  Mechanical tab  → /mechanical
  software.html    Software tab    → /software
  styles.css       All styles
  main.js          Scroll fade-ins + footer year
  img/             Images (from the portfolio PDF)
```

## Run locally

```bash
npm install
npm start          # http://localhost:3000
```

## Deploy to Railway

1. Push this folder to a new GitHub repo:
   ```bash
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<you>/grace-site.git
   git push -u origin main
   ```
2. In Railway: **New Project → Deploy from GitHub repo** → pick the repo.
   Railway detects Node and runs `npm start`. No variables needed; it sets `PORT` for you.
3. In the service: **Settings → Networking → Generate Domain** to get a public `*.up.railway.app` URL.
4. (Optional) Custom domain: **Settings → Networking → Custom Domain**, then add the CNAME record it gives you at your domain registrar.
5. (Optional) Set **Healthcheck Path** to `/health`.

Every push to `main` redeploys automatically.

**No GitHub?** Install the Railway CLI (`npm i -g @railway/cli`), then from this folder run `railway login`, `railway init`, `railway up`, and `railway domain`.

## Editing content

- Text lives directly in the three HTML files. Each project is its own `<article class="project">` or `<div class="card">` block: copy one to add a project.
- To swap an image, drop a new file in `public/img/` and update the `src`.
- Accent colors are at the top of `styles.css` (`--blue` for Mechanical, `--coral` for Software).
