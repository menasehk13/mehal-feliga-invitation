# መሀል ፍለጋ — የመጽሐፍ ምረቃ መንገድ መምሪያ

Mobile-first Amharic invitation and taxi-route guide for the launch of **መሀል ፍለጋ** by **አለባቸው አንገሎ** at Commerce Graduates Association, Meskel Flower, Addis Ababa.

## Features

- Seven selectable origins: Ayer Tena, Bole, Piassa, Megenagna, CMC, Mexico, and Saris
- Animated lightweight city map and moving blue taxi
- Practical Amharic taxi-transfer guidance
- Google Maps links for live directions and traffic-aware navigation
- Share sheet, copyable venue, and QR code
- Responsive layout, accessible motion preferences, and a CSS 3D book scene

## Local development

```bash
npm ci
npm run dev
```

## Production and deployment

No environment variables or backend services are required. Build the static site with:

```bash
npm run check
npm run build
```

The deployable site is generated in `dist/`. On Vercel, Netlify, Cloudflare Pages, or another static host, use:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js: version 20 or newer

To test the production build locally:

```bash
npm run preview -- --host 0.0.0.0
```

## Important note

Public taxi routes and journey times can change with traffic and local operations. The in-page routes are a visual guide; guests should confirm the final direction with the taxi assistant and use the Google Maps handoff for live navigation.
