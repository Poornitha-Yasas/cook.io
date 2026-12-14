# Cook.io — Cooking Made Easy

A modern, responsive culinary recipe discovery web application featuring curated global recipes, live multi-criteria filtering, interactive serving scaling, ingredient checklists, and persistent bookmarking.

## Features

- **Curated Global Recipe Catalog & Edamam API Support** — Ships with 26 rich, built-in recipes across Breakfast, Lunch, Dinner, Snack, and Teatime (Asian, French, Italian, Indian, Mediterranean, Mexican, Japanese, Middle Eastern, and American cuisines) so the app works reliably out-of-the-box, while seamlessly supporting live Edamam Recipes v2 API credentials when configured.
- **Powerful Search & Multi-Filter Explorer** — Filter recipes by keyword, cooking time, ingredient count, calories, diet labels, health preferences, meal type, dish type, and cuisine with active filter chips and instant reset.
- **Interactive Recipe Detail Page** — Includes a dynamic **Serving Scaler** (`-` / `+`) that recalculates ingredient quantities in real time, **interactive ingredient checkboxes** with progress tracking, per-serving **Nutrition Facts** breakdown, and numbered step-by-step cooking directions.
- **Personal Cookbook (`localStorage`)** — Bookmark and remove recipes from any page with live saved-count badges in the header and mobile navigation bar, plus toast notifications.
- **Warm Light & Dark Themes** — Glassmorphic sticky header and `localStorage`-persisted light/dark theme toggle that respects system preferences.
- **Fully Responsive** — Tailored layouts for mobile, tablet, and desktop with a bottom navigation bar on mobile and a persistent filter sidebar on desktop.

## Project Structure

```text
cook.io/
├── index.html                 # Home page (hero search, meal tabs, cuisine sliders, health tags)
├── recipes.html               # Recipe explorer with accordion filter sidebar & active filter chips
├── detail.html                # Recipe detail view with serving scaler, checklist, nutrition & steps
├── saved-recipes.html         # Personal saved cookbook backed by localStorage
├── favicon.svg                # Branded Cook.io SVG favicon
├── LICENSE                    # MIT License
├── README.md                  # Project documentation
└── assets/
    ├── css/
    │   └── style.css          # Warm culinary design system (light & dark themes)
    ├── images/                # Brand SVGs and hero/fallback photography
    └── js/
        ├── api.js             # Edamam API client with automatic local dataset fallback
        ├── recipes-data.js    # 26 curated recipes with ingredients, nutrition & directions
        ├── global.js          # Shared card builder, bookmarking, saved badge & toast alerts
        ├── module.js          # Time formatting & ingredient quantity scaling utilities
        ├── theme.js           # Light/dark theme manager (localStorage-persisted)
        ├── home.js            # Home page search, meal tabs & cuisine sliders
        ├── recipes.js         # Filter accordions, URL param syncing & recipe grid
        ├── detail.js          # Recipe details, serving scaler & ingredient checklist
        └── saved_recipes.js   # Saved recipes manager
```

## Getting Started

No build step is required — Cook.io is built with pure HTML5, CSS3, and ES Modules.

1. Clone the repository:
   ```bash
   git clone https://github.com/Poornitha-Yasas/cook.io.git
   cd cook.io
   ```
2. Serve the project with any static server (e.g., VS Code Live Server, `npx serve .`, or `python -m http.server 8080`).
3. Open `http://localhost:8080` in your browser.

*(Optional)* To connect live Edamam API keys, define `window.COOKIO_CONFIG = { appId: "YOUR_APP_ID", apiKey: "YOUR_API_KEY" }` before `api.js` loads. If omitted or unavailable, Cook.io automatically serves its curated built-in catalog.

## Author

**Poornitha Yasas** — [GitHub](https://github.com/Poornitha-Yasas)

## License

This project is licensed under the [MIT License](./LICENSE).
