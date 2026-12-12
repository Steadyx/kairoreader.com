# Kairo Reader Landing Page

Minimal Solid + Tailwind landing page for Kairo, the RSVP-first Android reader.

## Local Development

```bash
npm install
npm run up
```

Open `http://localhost:5173`. This runs Vite directly, so edits hot reload in the browser.

Stop the dev server:

```bash
npm run stop
```

## Production Build

```bash
npm run build
npm run serve
```

The build is prerendered into `dist/index.html` so the landing-page copy, headings, and structured data are present without waiting for client-side JavaScript.

## Cover artwork

The desktop illustration lives in `assets/plates/lake.png`. After changing it, run `npm run artwork:lake` with ImageMagick and `avifenc` installed. Commit the updated `src/artwork/lake.avif` alongside the original. The mobile layout has its own portrait illustration in `src/artwork/lake-mobile.avif`.

Normal builds use the checked-in AVIF files and need no image tools. The source PNG stays out of `dist/`.

## Colima + containerd + nerdctl

The container path is for a production-style static preview. It builds the site and serves `dist/` with Caddy, so it does not hot reload when you edit source files. Use `npm run up` while actively working on the page.

Start Colima with containerd:

```bash
colima start --runtime containerd
```

Build and run the static container:

```bash
npm run container:up
```

Open `http://localhost:8082`.

Stop the static container:

```bash
npm run container:stop
```

Check what is running:

```bash
npm run status
```

The scripts use the native Apple Silicon Colima binary from `/opt/homebrew/bin` when it is available, so they avoid the Rosetta Lima issue.

If you prefer direct compose:

```bash
colima nerdctl -- compose -f compose.local.yaml up --build
```

## Automated dependency and VPS maintenance

GitHub Actions validates every pull request with Node 24 and npm 12. Dependabot checks npm packages, container base images, and GitHub Actions each Monday. Minor and patch updates merge only after the validation workflow passes; major updates stay open for review.

GitHub Actions builds and checks the site on the runner. The production archive includes the prerendered `dist/` files, Caddy configuration and deployment scripts. CI smoke-tests this package. The VPS refreshes the Caddy image and serves the checked files without installing Node or npm.

A separate weekly VPS maintenance workflow applies safe Debian/Ubuntu package upgrades, refreshes Caddy using the last uploaded site and health-checks the result. It does not remove packages or reboot the server automatically. The workflow reports held packages and required reboots for manual review.
