# Run Worka locally with Next.js

This workspace contains `WorkaLanding.jsx` and `workaImages.js` at the repository root.

To run with Next.js locally:

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open http://localhost:3000

Notes:
- The page `pages/index.jsx` dynamically imports `WorkaLanding.jsx` with `ssr: false` to avoid server-side rendering errors since the component uses browser globals.
- If you want Tailwind styling, follow the official Next + Tailwind setup after `npm install`.
