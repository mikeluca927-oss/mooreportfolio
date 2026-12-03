# Moore Finance Portfolio

A student-built guide to every finance club, investment fund and program at the Darla Moore School of Business. Each club has its own page with an overview, the current board and a button to its site. The Carolina Finance Scholars directory (scholars, alumni, program, placements, apply) is built in as its own section.

Not an official University of South Carolina website.

## Routes

- `#/` home with the rotating logo sphere
- `#/clubs` directory with category filters and search
- `#/club/<slug>` club page (overview, board, links)
- `#/finance-scholars` and `/scholars`, `/alumni`, `/program`, `/placements`, `/apply`

## Run locally

```bash
npm install
npm run dev
```

## Data

- `src/clubs.ts`: every club, its board, links and logo. Boards come from Garnet Gate and club sites (Dec 2026). Edit this file to update a board.
- Club logos load from Garnet Gate's image CDN. To self-host, drop files in `public/clubs/` and point `logo` at them.
- Board members who are Finance Scholars get their photo and profile automatically from `public/data.json`.
- `public/data.json`, `public/photos/`, `public/logos/`: Finance Scholars data, same as the fs repo.
