# Antou — a personal workbench for DSH

A personal task workbench that lives inside DeepSeek Harness (DSH). Four surfaces in one panel: **what to finish today, everything on your plate, a place to put stray thoughts, and whether your long-term goals are moving**. All data stays in your browser — no server, no upload.

![Today · Minimal](docs/screenshots/today-minimal.png)

## What it does

- **Today** — three focus items, today's schedule, one-tap check-off; quick memos drop into Notes.
- **Tasks** — grouped by due date with All / Today / This week / Overdue filters; a detail panel with subtasks and related notes; a 25-minute focus timer; add new tasks.
- **Notes** — list on the left, editor on the right; working tag filters, editable title and body, new notes; turn a memo into a task.
- **Track** — yearly progress, streak, four long-term goals, a 12-week heatmap and a monthly review.
- **Five skins**, switched with one click from the top bar and remembered: Minimal, Tech, Cream, Brutalist, Glass.

## Install

Requires DSH **0.2.2-rc.1** or newer.

```sh
dsh plugin --profile desktop add git+https://github.com/ashuai365/dsh-plugin-antou.git#v0.1.1
```

Or install the release tarball directly, without git:

```sh
dsh plugin --profile desktop add https://github.com/ashuai365/dsh-plugin-antou/releases/download/v0.1.1/dsh-plugin-antou-0.1.1.tgz
```

An "Antou" entry appears in the sidebar after install. Change `v0.1.1` to any other tag to pin a different version.

## Where the data lives

The panel seeds itself with demo data; your edits are saved in the **current browser's** `localStorage` under `antou.workbench.v1`. Other browsers and devices do not sync, and clearing site data clears the workbench. There is no backend and the plugin does not read project files.

## The five skins

![Tech](docs/screenshots/today-tech.png)

| Skin | Character |
| --- | --- |
| Minimal | Black on paper, hairlines, 10px radii; hierarchy from type and space (default) |
| Tech | Blue-grey ground, blue primary, stronger numerals |
| Cream | Warm oat ground, brown primary, 22px radii and pill tags |
| Brutalist | Yellow ground, 3px black borders, hard shadows, monospace display type |
| Glass | Warm/cool light, translucent frosted cards, orange primary |

## Development

```sh
npm i             # dev dependency (Playwright)
npm run build     # generate client.js from design/
npm test          # smoke test against test/harness.html in local Chrome
```

- `design/` is the UI source (page markup, `tokens.css`, `app.css`, components, `theme.js`). Edit here, then build.
- `src/runtime.js` holds behaviour: routing, check-off, new task/note, focus timer, theme memory, localStorage.
- `client.js` is generated — do not edit it by hand.
- `test/harness.html` runs the panel in a stub-React shell for quick browser debugging.

## Boundaries

- Demo data is for presentation; search, tidy, archive and reminder buttons are placeholders that show "next version".
- No network, accounts, cloud sync, export or collaboration.
- "Adjust" on long-term goals is display-only and does not write back.

## License

MIT
