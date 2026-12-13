# SpendWise

A local-first personal finance dashboard concept with an editorial fintech interface.

## Run

Open `index.html` directly, or run `python3 -m http.server 8000` from the parent folder and visit the SpendWise directory. The Lab Switcher resolves to the sibling December Projects Hub locally and to `https://richardsyops.github.io/december-projects-hub/` on GitHub Pages. Adjust `LAB_CONFIG` at the top of `js/app.js` if the hosting setup changes.

## Features

- Warm daylight theme by default, with a persistent charcoal dark mode.
- Available balance calculated from recorded income and expenses.
- Weekly cashflow chart generated from the transaction ledger.
- Monthly budget ring and remaining-budget progress.
- Savings pots with create/delete actions and progress indicators.
- Add, delete, search and filter transactions.
- Resettable Nigerian-naira sample data.
- Responsive layout, accessible controls, visible focus states and reduced-motion support.

## Data boundary

SpendWise is a front-end product demo. Records and preferences are stored in the current browser's localStorage. No bank, payment provider, authentication service or remote database is connected. All figures and merchant activity are sample data.
