# mainsworld.org

The public, community-editable knowledge base for **Main's World** and for
**SHIP** (a Secure Human Interaction Protocol). Built with
[Docusaurus](https://docusaurus.io/).

This repo is intentionally **separate from the app repo** and holds only
public-appropriate content — no secrets, app IDs, security internals, or
unshipped economics stated as fact. See [`docs/contribute.md`](docs/contribute.md)
for what belongs here.

## Local development

```bash
npm install
npm start        # live preview at http://localhost:3000
```

Edit any file under `docs/`; pages hot-reload as you save.

## Build

```bash
npm run build    # static output in ./build
npm run serve    # preview the production build locally
```

## Deployment — Cloudflare Workers (static assets)

Deployed as a static-assets Cloudflare Worker (see `wrangler.jsonc`, which serves
the `./build` output). In the Worker's **Settings → Build**:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`
- Node is pinned to 22 via `.node-version`.

Cloudflare Workers Builds publishes each push to `main`. The custom domain
`mainsworld.org` is configured under **Domains**. The default `npm run deploy`
script targets GitHub Pages. Leave it out of the Cloudflare release process.

### If a production deployment fails

1. Open **Workers Builds: mainsworld-org** on the latest `main` commit in
   GitHub. Check which step failed. A successful GitHub build or a working
   branch preview only confirms that the site built or uploaded.
2. If the upload succeeded, run `npx wrangler deployments status` from this
   directory with an authenticated Cloudflare account. Compare the active
   version and traffic share with the build log. A later settings update can
   fail even after the new version receives traffic.
3. For a Workers API error, check [Cloudflare Status](https://www.cloudflarestatus.com/).
   After recovery, confirm the failed commit is still the tip of `main` and
   no newer deployment has replaced it. Select
   [**Retry build**](https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/)
   in Cloudflare's build details.
   Retrying an older commit could undo a newer release.
4. Confirm the production build succeeded, its version serves 100% of traffic,
   and the changed page is live on [mainsworld.org](https://mainsworld.org/).

## Contributing

Every page has an "Edit this page" link. See
[`docs/contribute.md`](docs/contribute.md) or the live
[Contribute guide](https://mainsworld.org/contribute).

## Assets still to add

- `static/img/logo.svg` — currently the Docusaurus default; replace with the
  Main's World mark.
- `static/img/favicon.ico` — replace with the MW favicon.
- `static/img/social-card.jpg` — social/share preview image (referenced in
  `docusaurus.config.ts`).
