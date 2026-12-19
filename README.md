# Pankaj Jyoti Sports Academy — Frontend

Public website for **Pankaj Jyoti Sports Academy** (maroon & gold premium box
design, logo from `assets/logo.png`). Static only — no database, no secrets.
All data comes from the **backend** project (`../backend`).

## What is on the site

Home (hero + stats) · About · Sports Programs (Pencak Silat main + 3 more) ·
Coaches · Classes & Timing · Fees ₹1,500 / ₹2,500 / ₹3,500 · Tournaments &
Events · Uniform Shop (Buy Now → saves an order in the backend, then opens
WhatsApp) · Photo Gallery (lightbox) · Admission Form (saves in the backend,
then opens WhatsApp) · Student Login (belt progress, attendance, fee status) ·
Contact & WhatsApp · Hindi / English switch.

The **Admin** link in the menu opens the backend Admin Panel in a new tab.
There is no admin code in this project — the backend owns it.

## Files

| File | What it is |
|---|---|
| `index.html` | Page shell, all public sections |
| `styles.css` | Maroon & gold design, responsive |
| `app.js` | Loads content from the backend API, renders sections, forms, student login |
| `config.js` | **Backend API URL — the one file you must edit after deploying the backend** |
| `assets/` | Logo, hero photo, 5 gallery photos |
| `wrangler.toml` / `package.json` | Cloudflare Pages project `pankaj-jyoti-sports-academy-frontend` |

If the backend is not reachable, the page still renders its built-in content
and the forms fall back to WhatsApp only.

## 1. Connect it to the backend (do this first)

Deploy the backend first (see `../backend/README.md`). It gives you a URL
like `https://pankaj-jyoti-sports-academy-backend.<your-subdomain>.workers.dev`.

Edit `config.js`:

```js
window.PJSA_API_BASE = 'https://pankaj-jyoti-sports-academy-backend.<your-subdomain>.workers.dev';
```

Leave it as `''` only for same-origin use or for the offline preview.

## 2. Run locally

```bash
cd frontend
npm install
npm run dev        # http://localhost:8788
```

For local testing against a local backend, set `config.js` to
`http://localhost:8787` (backend `npm run dev --local`).

## 3. Push to GitHub

```bash
cd frontend
git init
git add .
git commit -m "Pankaj Jyoti Sports Academy — frontend"
git branch -M main
git remote add origin https://github.com/<your-github-username>/pankaj-jyoti-sports-academy-frontend.git
git push -u origin main
```

(Replace `<your-github-username>` with your GitHub username. Create the empty
repo `pankaj-jyoti-sports-academy-frontend` on github.com first.)

## 4. Deploy on Cloudflare Pages (free tier)

1. Log in to Cloudflare (dash.cloudflare.com) with your Gmail account.
2. **Workers & Pages → Create → Pages → Connect to Git** → choose the
   `pankaj-jyoti-sports-academy-frontend` repo.
3. Project name: `pankaj-jyoti-sports-academy-frontend`.
4. Framework preset: **None**. Build command: *(leave empty)*.
   Build output directory: `.` (this folder is the site root).
5. **Save and Deploy**. You get a URL like
   `https://pankaj-jyoti-sports-academy-frontend.pages.dev`.
6. Every `git push` to `main` redeploys automatically.

Or from the command line (after `npx wrangler login`):

```bash
npm run deploy
```

## 5. Custom domain (optional, paid)

Pages project → **Custom domains** → add your domain (for example
`www.pankajjyotiacademy.com`) and follow Cloudflare's DNS steps. A domain
itself costs roughly ₹800–1,000/year from a registrar; Cloudflare hosting
stays free.

## Notes

- No "Muse" branding anywhere in the site — only the academy's name and logo.
- Contact email seeded in the backend: `asdfgaadil7549@gmail.com`.
  Change it from the backend Admin Panel → Edit Website.
- WhatsApp number is read from the backend site content, so the academy can
  change it in the Admin Panel without touching this code.
