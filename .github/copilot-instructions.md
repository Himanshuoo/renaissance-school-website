<!--
Guidance for AI coding agents working on the Renaissance School static SPA.
Keep this short, actionable and specific to this repo.
-->

# Copilot / AI Agent Instructions

**Purpose:** Help an AI agent be immediately productive editing, debugging, and extending this small static SPA.

- **Big picture:** This is a client-side, hash-routed single-page site (no backend). Pages are rendered from JS templates and injected into `#page-root`.
  - Entry files: `index.html` (loads assets), `js/components.js` (navbar/footer/chat), `js/pages.js` (page templates & form logic), `js/router.js` (hash-based router + page init hooks), `js/main.js` (app init, theme, observers).

- **How routing + rendering works (important):** `js/router.js` maps hash paths to logical page ids and calls `renderPage(page)` which inserts HTML returned by `get<Something>Page()` functions defined in `js/pages.js`. After inserting markup Router expects some page-init helpers to run (e.g. `initScrollAnimations()`, `initCounters()`, `initGallery()`, `initForms()`, `initHomeSlider()`, `initLightbox()`). When changing templates, preserve data-page attributes and element IDs used by these helpers.

- **Run / preview locally:** This is a static site—use a simple static server from the project root.
  - Python (recommended):
    ```powershell
    Set-Location -Path 'c:\Users\iamhi\.gemini\antigravity\scratch\renaissance-school'
    python -m http.server 8000
    # open http://localhost:8000
    ```
  - Node (npx):
    ```powershell
    npx http-server -p 8000
    ```

- **Quick debugging tips:**
  - Open DevTools -> Console to view runtime errors (missing functions or typos in templates are common when editing `js/pages.js`).
  - Put breakpoints in `router.js` (`handleRoute`, `renderPage`) and `main.js` (`initApp`, `initScrollAnimations`) to step through initialization.
  - When adding new page templates, ensure `data-page` links in navbar/mobile nav match `routes` keys in `js/router.js`.

- **Project conventions & patterns:**
  - Templates live as template-returning functions in `js/pages.js` named `get<Title>Page()` (e.g., `getAdmissionsPage`). Keep markup as template strings and avoid moving them into separate files unless you update the loader order in `index.html`.
  - Persistent UI components are rendered programmatically by `js/components.js` via `renderNavbar()` and `renderFooter()`. Modify these functions when changing global UI structure.
  - Theme stored in `localStorage` key `rhs-theme`; toggle via `toggleTheme()` and `#theme-toggle` button.
  - Animations use CSS classes (`animate-on-scroll`, `visible`) driven by IntersectionObserver in `initScrollAnimations()`.

- **When editing pages/templates:**
  - Preserve `id` attributes used by JS helpers (`page-root`, `site-header`, `site-footer`, `chat-container`, `gallery-grid`, `lightbox`, etc.).
  - If you add interactive features, register/init them in `renderPage()` post-insert (router.js uses a short `setTimeout` to call page helpers). Prefer to add a small `initX()` function in `pages.js` and call it from router's post-init list.

- **Tests / CI:** There are no automated tests or build steps. Keep changes small and validate by running the static server and checking common pages (`/`, `#/about`, `#/admissions`, `#/gallery`).

- **Examples from the codebase:**
  - Navigation links use `data-page` attributes: `<a class="nav-link" data-page="about" href="#">About Us</a>` (see `js/components.js`).
  - Router maps hash keys to pages in `js/router.js` (`routes` object). Always update both `routes` and the nav when adding a new page.
  - The admission form is in `getAdmissionsPage()` and posts are handled by the inline `onsubmit` handler `submitAdmissionForm(event)` (search in `js/pages.js` for the function implementation before renaming handlers).

If anything here is unclear or you'd like the file to include additional examples (e.g., common console errors you've seen, preferred commit message format), tell me and I'll iterate.
