# Antou — a personal workbench for DSH

A personal task workbench that lives inside DeepSeek Harness (DSH). Four surfaces in one panel: **what to finish today, everything on your plate, a place to put stray thoughts, and whether your long-term goals are moving**. All data stays in your browser — no server, no upload.

![Today · Minimal](docs/screenshots/today-minimal.png)

## What it does

- **Today** — three focus items, today's schedule, one-tap check-off; checking a task updates this week's count, task counters and the heatmap; memos can be written, edited and turned into notes.
- **Tasks** — grouped by due date with All / Today / This week / Overdue filters; a filter dialog (project, priority, undone only) and comfortable/compact views; add, rename, complete, delete with undo, attach a private note, split subtasks; a 25-minute focus timer.
- **Notes** — list on the left, editor on the right; tag filters, search, new notes, editable title and body; archive, delete with undo, turn a note into a task.
- **Track** — yearly progress, longest streak, four long-term goals (edit value and wording), a 12-week heatmap and a monthly review; progress, daily average and the heatmap are computed from real check-offs.
- **Global search** — search tasks, notes and memos from the top bar or ⌘K; results jump straight to the item.
- **Settings** — click the avatar in the lower left to export a JSON backup, import one, or restore the demo data.
- **Five skins**, switched with one click from the top bar and remembered: Minimal, Tech, Cream, Brutalist, Glass.

## Install

Requires DSH **0.2.2-rc.1** or newer.

```sh
dsh plugin --profile desktop add git+https://github.com/ashuai365/dsh-plugin-antou.git#v0.2.2
```

Or install the release tarball directly, without git:

```sh
dsh plugin --profile desktop add https://github.com/ashuai365/dsh-plugin-antou/releases/download/v0.2.2/dsh-plugin-antou-0.1.1.tgz
```

An "Antou" entry appears in the sidebar after install. Change `v0.2.2` to any other tag to pin a different version.

## Where the data lives

The panel seeds itself with demo data; your edits are saved in the **current browser's** `localStorage` under `antou.workbench.v2; the old v1 key is migrated automatically`. Other browsers and devices do not sync, and clearing site data clears the workbench. There is no backend and the plugin does not read project files.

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
- `src/runtime.js` holds behaviour: routing, check-off, creating/editing/deleting tasks and notes, search, settings and import/export, focus timer, theme memory, localStorage.
- `client.js` is generated — do not edit it by hand.
- `test/harness.html` runs the panel in a stub-React shell for quick browser debugging.

## Boundaries

- The first run seeds demo data; after that everything lives in this browser. No network, accounts or cloud sync.
- New tasks use Today / Tomorrow / This week / Next week presets, with no calendar picker; tasks and notes have no attachments.
- The notification menu counts current overdue and today's tasks; it does not send system notifications.
- Memos are stored locally; the inline field is an entry point, and the actual text is written in the dialog.

## License

MIT
