# Deploying the OpenEventor landing site

This is a static React + Vite site. It builds to `dist/` and is meant to be
hosted on **Cloudflare Pages** at **openeventor.com**.

## 1. Push to the Landing repo

The git remote is already configured to
`https://github.com/OpenEventor/Landing.git`. Create that repository on GitHub
first (empty, no README), then:

```bash
cd ~/projects/openeventor3/landing
git push -u origin main
```

If your default branch is named `master`, push that instead (or rename it with
`git branch -M main` first).

## 2. Connect the repo to Cloudflare Pages

1. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages →
   Connect to Git**.
2. Select the **OpenEventor/Landing** repository.
3. Configure the build:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 18 or newer (set `NODE_VERSION=20` as an environment
     variable if the default is older).
4. Click **Save and Deploy**. Every push to the `main` branch will trigger a new
   deployment automatically.

## 3. Attach the custom domain (openeventor.com)

1. In your new Pages project go to **Custom domains → Set up a custom domain**.
2. Enter `openeventor.com` (and optionally add `www.openeventor.com`).
3. **If the domain is on Cloudflare DNS:** Pages adds the required DNS records
   for you automatically — just confirm.
   **If the domain's DNS is elsewhere:** add a `CNAME` record pointing your
   domain (or `www`) to the Pages hostname Cloudflare shows you
   (`<project>.pages.dev`). For the apex/root `openeventor.com`, use a `CNAME`
   (Cloudflare supports CNAME flattening at the root) or the `A`/`AAAA` records
   Cloudflare provides.
4. Wait for the domain status to become **Active** and the SSL certificate to be
   issued (usually a few minutes).

## 4. SPA routing

The app uses client-side routing (`/privacy`). The file
[`public/_redirects`](./public/_redirects) contains:

```
/*    /index.html   200
```

Cloudflare Pages serves this so that deep links like `openeventor.com/privacy`
load correctly and a refresh on that page does not 404. It is copied into `dist/`
during the build — no extra configuration needed.

## Local commands

```bash
npm install      # install dependencies
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build locally
```
