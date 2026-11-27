# CLAUDE.md

## Tech Stack
- Plain HTML, CSS, and JavaScript only.
- No frameworks, no build step. Files open directly in a browser.

## Project Structure
- `index.html` — portal homepage (tool cards)
- `tools/` — one page per tool (`airframe-types.html`)
- `css/styles.css` — shared styles, including light and dark theme colours
- `js/theme.js` — light/dark toggle, shared by every page
- `js/airframe-types.js` — logic and content for the Airframe Structure Types tool (type picker and quiz)
- `assets/` — images and other static files (add when needed)

Update this section as the structure grows.

## Key Requirements
1. Every page must be responsive and work on desktop, tablet and phone.
2. Users can toggle between a light and a dark theme. The default is the light theme.
3. Text must stay easy to read, with good contrast, in both the light and the dark theme.

## Rules for Claude
- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.

## Feature Plan
A portal for students where visitors try small web tools on Airframe Structure Engineering.

### Portal structure
- **Homepage (`index.html`):** short intro plus one card per tool. Each card links to its tool.
- **Opening a tool:** the visitor clicks a card and lands on that tool's own page in `tools/`.
- **Getting back:** every tool page has a "Back to all tools" link and a header link to the homepage.
- **Adding a new tool later:** create a new page in `tools/` (plus its own script in `js/`), then add one card to the homepage. Nothing else changes.

### Phases
1. **Phase 1: portal plus first tool.**
   - [x] Portal homepage with theme toggle and a placeholder "Tool 1 — coming soon" card that opens and closes (done)
   - [x] Real tool: "Airframe Structure Types" (pick a type, see its details, then take a short quiz) (done)
2. **Phase 2: more tools.** Add further small tools, one at a time, using the steps above.
3. **Phase 3: polish.** Improve the homepage as tools grow (for example, grouping or search), and refine the content.
