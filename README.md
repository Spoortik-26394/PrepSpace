# PrepSpace

Turn a job description into a study checklist, keep every document next to the topic it belongs to, and know what to revise before the interview.

![PrepSpace dashboard](docs/home.png)

## Demo



https://github.com/user-attachments/assets/16690a6f-c9c0-4300-be07-d43fab3146b8



The data in the video and screenshots is demo data. None of it is real.

## Why I built it

I was preparing for a few different roles, and it got messy. I had notes everywhere, and I needed one place for a tracker, a checklist, my documents, and reminders for what to revise. So I built this, with AI help.

## What it does

- **Job description to checklist:** suggested topics are grouped and marked must-have or nice to have. You edit and approve them before anything is saved.
- **One shared library:** a topic, its PDFs, images, links, notes and comments are stored once and used by every role that needs them.
- **Progress per role:** the same topic can be done for one role and not started for another.
- **Comments and flags:** these collect in one revision inbox, with optional review dates.
- **Safe reset:** reset a topic, a category or a role. Documents, comments and flags stay, and you can undo it.
- **Dashboard:** countdown, role map, calendar, progress and what to study next, all worked out from your own data.

![Role view](docs/role.png)

## Run it

There is nothing to install. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then open http://localhost:8000 and choose **Try it with sample data**.

To host it, go to the repository's **Settings > Pages**, deploy from the `main` branch, root folder.

## How it works

Plain HTML, CSS and JavaScript, with no framework and no build step.

| File | Purpose |
|---|---|
| `index.html` | Page structure and dialogs |
| `styles.css` | Colours, layout and components |
| `app.js` | State, views, dashboard charts and actions |
| `store.js` | Storage layer |
| `sample-data.js` | Made-up demo content |

Data model:

```
roles ──< links >── topics ──< docs
                       └─────< comments (on a topic or a document)
```

`links` holds everything specific to one role and one topic: status, importance, category, flag, review date and documents read. That is what lets roles share material without sharing progress.

`store.js` hides where data lives. In a normal browser it uses IndexedDB. The same code also runs as a Claude artifact, where it uses hosted storage and can ask Claude for the checklist directly.

## Design decisions

- **Topics are shared, not copied into each role.** Separate workspaces would recreate the duplicate-folder problem.
- **"Needs revision" is a flag, not a status.** A topic can be finished and still need another look.
- **No API key in the code.** In the standalone version you copy a ready-made prompt into any AI chat and paste the reply back.

## Limits

- Data stays in one browser. There is no sync, and clearing site data deletes it.
- Files can be PDF, PNG, JPG, GIF, WebP, TXT, MD or CSV.

## Next

- Ask questions across uploaded documents, with page references
- Spaced review reminders
- Backup and restore
- Android version

## Copyright

© 2026 Spoorti Koujalagi. All rights reserved. Shared for portfolio viewing. Please contact me before reusing any part of it.
