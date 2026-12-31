# Metalogrom Events Admin

CLI for managing cities, their sources and upcoming events.

Requires Node 24+ and pnpm. Run `pnpm install`, then set `API_URL`, `ADMIN_KEY` in `.env.production` (prod) and `.env` (dev).

```bash
# List commands
pnpm commands

# Add and delete a city
pnpm city-add --name new-york --label "New York" --country US
pnpm city-delete 1

# Add and delete a source (--city is the city ID)
pnpm source-add --city 1 --name "Example" --url https://example.com/events --category "mixed"

# List a city's sources (by city ID)
pnpm source-list 1

# Delete city source (by source ID)
pnpm source-delete 1

# Collect events for the next 7 days (by city ID)
pnpm events 1
```

`events` reads the first page of each source and saves a numbered list to `output/city-<id>-<date>.md`.

Deleting a city also deletes its sources.

Commands run on prod. Add `:dev` (for example `pnpm events:dev 1`) to use your local `events-api`.

## Development

```bash
pnpm install
pnpm dev
pnpm typecheck
```

Generate `ADMIN_KEY` with 

```bash
openssl rand -hex 32
```

Put local values for `AI_GATEWAY_API_KEY`, `ADMIN_KEY`

## Git init

```bash
git status
git add .
git commit -m "hello world"

git remote add origin https://github.com/maksymiliankarol/events-admin.git
git branch -M main
git push -u origin main
```

## Git daily

```bash
git status
git add .
git commit -m "message"
```
