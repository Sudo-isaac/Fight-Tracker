# Road to the Cage

A fight-camp training tracker PWA for amateur MMA athletes — dashboard, fight camps,
training log, skills radar, weight tracking, calendar, analytics, and achievements.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview   # test the production build locally
```

The build output goes to `dist/`.

## Deploy to Netlify

1. Push this folder to a GitHub repo.
2. In Netlify: **Add new site → Import from Git** → pick the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy. Netlify will auto-redeploy on every push to your default branch.

## Data storage

All data is stored in the browser's `localStorage` (see `src/lib/storage.js`) —
nothing leaves the device, and there's no backend. Clearing browser data or
switching devices will lose the data. If you want sync across devices, swap
`src/lib/storage.js` for calls to a real backend/API and everything else
in the app keeps working unchanged (it only ever calls `getData()`/`setData()`).

## PWA / "Add to Home Screen"

This is configured with `vite-plugin-pwa`, which generates the manifest and
service worker automatically at build time. After deploying:
- On iPhone (Safari): Share → Add to Home Screen
- On Android (Chrome): menu → Install app / Add to Home Screen

Replace `public/icons/icon-192.png` and `icon-512.png` with your own artwork
any time — they're placeholder icons for now.
