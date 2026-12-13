# SpendWise

Local-first personal finance dashboard prototype from the December Product Lab.

## Run
Open `index.html` directly or run `python3 -m http.server 8000` from the parent folder. The Lab Switcher resolves to the sibling Hub folder locally and to `https://richardsyops.github.io/december-projects-hub/` on GitHub Pages. Adjust `LAB_CONFIG` at the top of `js/app.js` if hosting changes.

## Features
- Light theme by default with persistent dark mode.
- Summary cards, category donut chart and budget progress.
- Add, search, filter and delete transactions.
- Create and delete savings goals.
- Seeded Nigerian-naira sample data and reset action.
- Responsive layout, labelled forms, focus states and reduced-motion support.

## Data boundary
This is a front-end demo stored in the current browser. It is not connected to a bank, payment provider, authentication service or remote database. All figures are sample values.