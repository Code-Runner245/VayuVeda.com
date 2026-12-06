# Vayu Veda Wellness Centre – Website

React (Vite) + plain CSS. Fully responsive (mobile + desktop), no backend needed.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # creates /dist (the folder you upload/host)
```

## Edit content
Everything (phone, address, doctor name, conditions, therapies, FAQs, quiz) is in `src/data.js`.
Colours are CSS variables at the top of `src/styles.css`.

## Host it (free) – pick ONE

**A. Netlify Drop (easiest, no account setup needed beyond sign-up)**
1. `npm run build`
2. Go to https://app.netlify.com/drop and drag the `dist` folder in. Done – you get a live link.

**B. Vercel / Netlify with GitHub** – push this repo to GitHub, "Import project", keep defaults
(`vercel.json` / `netlify.toml` are already included).

**C. GitHub Pages** – push to a GitHub repo's `main` branch, then in
*Settings → Pages → Source* choose **GitHub Actions**. `.github/workflows/deploy.yml` deploys automatically.

For a custom domain (e.g. vayuvedawellness.in), add it in the host's *Domains* settings.

