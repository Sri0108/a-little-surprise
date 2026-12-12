# A Little Love for Kanna

A small, romantic birthday keepsake built with React and Vite. The page works without personal media; add your own photos and song in the central content file to make it yours.

## Personalise the surprise

1. Put image files in `public/images/` (for example `public/images/kanna-1.jpg`).
2. Put your song file in `public/music/` (for example `public/music/our-song.mp3`).
3. Edit [`src/data/birthdayContent.js`](./src/data/birthdayContent.js):
   - Set `heroPhoto` to a path such as `images/portrait.jpg`.
   - Fill the `src` values in `gallery` and `decemberPhotos`.
   - Set `song.src`, `song.title`, and `song.artist`.
   - Edit the `letter` string, captions, intro note, and playful response messages as you like.

The default photo entries are clearly marked samples from Wikimedia Commons; replace their `src`, `alt`, and `caption` values with your own. Use paths relative to `public/`, without a leading slash. For example, a file at `public/images/portrait.jpg` is `images/portrait.jpg`. Empty paths show a designed fallback instead of a broken image or audio control. Only use photographs you have permission to share.

For quick loading on phones, use resized, compressed WebP or JPEG photos. Gallery images are lazy-loaded.

### Sample media credits

- “Birthday cake.jpg” by Fir0002 — [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), [source](https://commons.wikimedia.org/wiki/File:Birthday_cake.jpg).
- “Bangalore palace.jpg” by SMit224 — [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), [source](https://commons.wikimedia.org/wiki/File:Bangalore_palace.jpg).
- “Bouquet de roses roses.jpg” by Jebulon — [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), [source](https://commons.wikimedia.org/wiki/File:Bouquet_de_roses_roses.jpg).
- “Clair de Lune” by Claude Debussy — the Wikimedia Commons recording is marked public domain; [source](https://commons.wikimedia.org/wiki/File:Clair_de_Lune_by_Claude_Debussy_(1905,_piano_solo).opus).

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site on every push to `main` (and can also be started manually).

1. Push this project to a GitHub repository and make sure the default deployment branch is `main`.
2. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Push a commit to `main`, or run **Actions → Deploy birthday website to GitHub Pages → Run workflow**.
4. After the workflow succeeds, open the Pages URL shown in the deployment job.

Vite uses the repository name as the base path in GitHub Actions, so a project site served from `https://OWNER.github.io/REPOSITORY/` can load its assets correctly. Local development uses `/`.

### Private repository plan limitation

GitHub Pages is available for public repositories on GitHub Free. Publishing Pages from a private repository requires a GitHub Pro, Team, or Enterprise plan. If your account is on GitHub Free and the source must stay private, do not expect this repository to publish via Pages for free; make a separate public repository containing only the site and media you are comfortable sharing, or use a different host with a suitable private-project plan. A public Pages site is accessible to anyone with its URL.

## Accessibility and media behavior

- The site does not autoplay music. Playback starts only after the play button is clicked.
- The letter, games, photo viewer, and final reveal are optional; no interaction is required to reach another section.
- Gallery photos are lazy-loaded, and missing or failed photos have a gentle fallback.
- Reduced-motion preferences are respected in the page animations and CSS transitions.
- Keep personal photos and audio in `public/` only if you are comfortable including them in the deployed site; files in a public GitHub repository are not private.
