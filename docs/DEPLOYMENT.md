# Deployment guide (GitHub → Vercel)

## 1. Push the project to GitHub

```bash
cd balli-portfolio
git init
git add .
git commit -m "Initial portfolio"
# Create an empty repo on github.com (no README), then:
git branch -M main
git remote add origin https://github.com/<your-username>/balli-portfolio.git
git push -u origin main
```

Check that `.env` is **not** in the commit (`git status` should not list it).

## 2. Import into Vercel

1. Go to vercel.com → **Add New → Project** → import the GitHub repo.
2. Vercel detects Vite. Keep the defaults:
   - Build command: `npm run build` (this also runs the post-build script)
   - Output directory: `dist`
   - Install command: `npm install`
3. `vercel.json` is already included. It serves the pre-built case-study HTML files first, sends every other path to the app, caches `/assets/*` for a year and adds basic security headers.

## 3. Configure environment variables

In **Project → Settings → Environment Variables**, add these for *Production* and *Preview*:

| Name | Value |
|---|---|
| `VITE_FORMSPREE_ENDPOINT` | `https://formspree.io/f/xxxxxxx` (from Formspree) |
| `VITE_SITE_URL` | `https://your-domain.com` (no trailing slash) |

These values are baked in at build time, so **redeploy** after changing them (Deployments → ⋯ → Redeploy).

## 4. Deploy

Click **Deploy**. Every push to `main` then deploys automatically, and every other branch gets a preview URL.

After the first deploy:
- Open the site on your phone and send yourself a test enquiry through the form. Confirm it arrives at panjabicoder@gmail.com.
- Open `https://your-domain.com/work/blossom-landscaping` directly (not by clicking a link) and check it loads.

## 5. Connect a custom domain

1. Buy a domain from any registrar (Namecheap, Cloudflare, GoDaddy and so on).
2. In Vercel: **Project → Settings → Domains → Add**, then enter `your-domain.com`. Also add `www.your-domain.com` and set it to redirect to the main one.
3. Vercel shows the DNS records. At the registrar, usually you add:
   - `A` record for `@` → `76.76.21.21`
   - `CNAME` for `www` → `cname.vercel-dns.com`
   (Always use the exact values Vercel shows. They can change.)
4. Wait until Vercel shows "Valid Configuration". SSL is issued automatically.
5. Update `VITE_SITE_URL` to the new domain and **redeploy**, so canonicals, OG tags and the sitemap use it.

## 6. Configure SEO indexing

1. Go to Google Search Console → **Add property → Domain** → verify with the DNS TXT record (at your registrar).
2. **Sitemaps** → submit `https://your-domain.com/sitemap.xml`.
3. **URL Inspection** → inspect the home page and each `/work/...` page → **Request indexing**.
4. Optional: do the same in Bing Webmaster Tools (it can import from Search Console).
5. Test social previews by pasting your URL into a LinkedIn post composer or the opengraph.xyz checker.
6. Check structured data at https://validator.schema.org with your home page URL.

`robots.txt` allows everything except `/404`. `404.html` is marked `noindex`.

## Updating content later

Edit files in `src/data/`, commit and push. Vercel rebuilds automatically. The sitemap, case-study pages and social previews regenerate on every build.
