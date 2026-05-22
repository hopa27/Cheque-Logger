# LV= CLANAD — Angular

Static Angular 18 port of the **Client Annuity Administration System** mockup.
Standalone components, no backend, no API calls — `ng build` produces a static
bundle that can be served from any static host.

## Run locally

```bash
cd lve-clanad-angular
npm install
npm start              # ng serve on http://localhost:4200
```

## Build static site

```bash
npm run build          # outputs to dist/lve-clanad/browser
```

Deploy the contents of `dist/lve-clanad/browser` to any static host
(Netlify, Vercel, S3, GitHub Pages, nginx, etc.).

## Project layout

```
lve-clanad-angular/
├── angular.json
├── package.json
├── tsconfig.json / tsconfig.app.json
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css                       # LVE design tokens + global styles
    ├── assets/
    │   └── lv-logo.png
    └── app/
        ├── app.component.ts             # Page shell: header, toolbar, footer
        ├── icon.component.ts            # Inline SVG icon set (no font needed)
        └── cheque-logger/
            ├── cheque-logger.component.ts
            └── cheque-logger.component.html
```

## Design system

- Fonts: **Livvic** (UI) + **Mulish** (body), loaded from Google Fonts
- Primary: `#006cf4`  ·  Navy: `#00263e`  ·  Secondary: `#04589b`
- Focus state: 3px green (`#178830`) border
- Buttons are pill-shaped (44px tall, 30px radius); compact variant `.lve-btn-sm` is 36px
- All styling is scoped under `.lve-root` so the kit can be dropped into a host app

## Features

- Header: LV= logo, divider, app title, primary **Logout** button (right)
- Toolbar: 9 secondary pill buttons (all disabled) + active **Log** button (opens modal)
- **Cheque Logger** modal (1200px) with:
  - Policy field, icon action row (Add / Post / Cancel / Delete / Change Company / Open)
  - Editable Cheque No + read-only Date / Amount / Transfer Company
  - Data grid with seeded cheques, alternating rows, hover/selected highlight, filler rows
  - **Find Cheque** lookup
  - **Change Company** modal (selectable list)
  - **Information** dialogs (confirm-delete + info)
- Sticky footer with LV= logo and registered office line
