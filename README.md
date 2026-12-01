# Gdańsk Curling Club – website

A website for the Gdańsk Curling Club: the sport, where you can try it, and what's going on in the club.

- **Polish** at `/`, **English** at `/en/`
- Pages: Home, About, Schedule, Membership, News, Gallery, Contact
- **Admin panel** at `/admin/` for the chairman and editors (posts with photos and YouTube videos, albums, page texts, schedule)
- **Automatic English translation** of new Polish posts (DeepL, free tier)
- No server or database. Content lives in this Git repo, and the site is plain HTML. Running cost is the domain only.

## How it works

```
Editor ──▶ /admin (Sveltia CMS) ──commit──▶ GitHub repo ──▶ Cloudflare Pages builds the site (~1 min)
                                               │
                                               └──▶ GitHub Action: translate new PL text → EN (DeepL), commit
```

| Part | Tool | Cost |
|---|---|---|
| Site generator | [Astro](https://astro.build) 7 + TypeScript | free |
| Admin panel | [Sveltia CMS](https://sveltiacms.app) (Git-based) | free |
| Hosting | Cloudflare Pages (or Netlify) | free |
| Videos | YouTube (club channel), embedded | free |
| Translation | DeepL API Free (500k characters/month) | free |
| Domain | e.g. `gdanskcurling.pl` | ~50–100 PLN/year |

## Project structure

```
src/
  content/
    news/<yyyy-mm-slug>/index.pl.md   ← post in Polish (+ its photos in the same folder)
    news/<yyyy-mm-slug>/index.en.md   ← English version (usually auto-translated)
    gallery/<yyyy-mm-slug>/index.md   ← photo album (+ photos)
    pages/{about,schedule,membership}.{pl,en}.md
  data/club.json                      ← address, contact, social links, weekly schedule
  content.config.ts                   ← content schemas (keep in sync with public/admin/config.yml)
  i18n.ts                             ← UI texts in both languages + URL map
  views/                              ← page templates shared by both languages
  pages/                              ← routes (PL at root, EN under /en)
public/admin/                         ← admin panel (index.html + config.yml)
scripts/translate.mjs                 ← PL → EN translation with DeepL
.github/workflows/translate.yml       ← runs the translation on every push
```

## Local development

Requires Node.js 24 (see `.node-version`).

```sh
npm install
npm run dev        # http://localhost:4321  (admin: http://localhost:4321/admin/)
npm run build      # production build into dist/
npm run check      # type check
```

**Editing content locally:** open `http://localhost:4321/admin/` in Chrome or Edge and choose *Work with Local Repository*, then select this folder. Changes are written straight to your files, with no login needed.

## Deployment (Cloudflare Pages)

1. Cloudflare dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → choose this repo.
2. Framework preset **Astro**, build command `npm run build`, output directory `dist`.
3. Add your domain under *Custom domains*. Update the domain in `astro.config.mjs`, `public/robots.txt` and `public/admin/config.yml` (`site_url`).
4. Every push to `main` (including posts saved in the admin panel) redeploys the site automatically.

## Admin login

Editors log in with a **GitHub account**. The chairman controls who can publish by adding people as collaborators: *GitHub repo → Settings → Collaborators → Add people*. To revoke access, remove them there.

Ways to sign in at `/admin/`:

- **Access token (works now, no setup):** each editor creates a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) limited to this repository with *Contents: Read and write*, then pastes it into the login screen.
- **"Sign in with GitHub" button (recommended for non-technical editors):** deploy the free [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) to Cloudflare Workers (about 10 minutes, instructions in its README), create a GitHub OAuth App pointing to it, then uncomment `base_url` in `public/admin/config.yml`.

## Automatic translation (PL → EN)

Editors write in Polish only. After each push, the GitHub Action `Translate content`:

- creates `index.en.md` for any post or page that has no English version yet;
- refreshes the English version when the Polish one changes, **but only** if the English text is still marked *Tłumaczenie automatyczne* (`machineTranslated: true`);
- never touches English text a person has corrected. In the admin panel, untick *Tłumaczenie automatyczne* after fixing the English.

Setup: create a free [DeepL API Free](https://www.deepl.com/pro-api) account, then add its key as the repository secret **`DEEPL_API_KEY`** (*Settings → Secrets and variables → Actions*). Without the key, the English site shows the Polish text with a short notice and keeps those pages out of Google until they are translated.

Run it by hand: `DEEPL_API_KEY=... npm run translate` (add `-- --dry-run` to only list what would be translated).

Gallery album titles have a separate optional English title field. Settings in `club.json` hold both languages side by side.

## Photos and videos

- Upload photos as they are. The build resizes them and converts them to WebP automatically.
- **Videos:** upload to the club's YouTube channel (can be *Unlisted*) and paste the link into the post. Videos are not stored in the repo. The player loads only after a click (no YouTube cookies before that, which keeps the site GDPR-friendly).
- The repo can hold a few GB of photos comfortably. If the gallery grows beyond that, move photos to Cloudflare R2 or Cloudinary.

## To do before launch

Placeholders marked `[do uzupełnienia]` / `[to fill in]` and other temporary values:

- [ ] `src/data/club.json`: real club name, email, phone, rink name and address, map coordinates, directions, social links, training times
- [ ] `src/content/pages/*.md`: club history, membership fees
- [ ] Domain in `astro.config.mjs`, `public/robots.txt`, `public/admin/config.yml`
- [ ] Real logo (`src/components/Logo.astro`, `public/favicon.svg`) and hero photo (`src/assets/hero.jpg`)
- [ ] Delete the sample posts and album (all images are generated placeholders)
- [ ] Google Search Console: verify the domain and submit `/sitemap-index.xml`
- [ ] Google Business Profile for the club (matters a lot for "curling Gdańsk" searches)
