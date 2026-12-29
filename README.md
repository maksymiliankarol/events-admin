# Metalogrom Locale Admin

CLI for managing cities and their sources.

Requires Node 24+ and pnpm. Run `pnpm install`, then set `API_URL` and `ADMIN_KEY` in `.env.production` (prod) and `.env` (dev).

```bash
# List commands
pnpm commands

# Add and delete a city
pnpm city-add --name new-york --label "New York" --country US
pnpm city-delete 1

# Add and delete a source (--city is the city ID)
pnpm source-add --city 1 --name "Example" --url https://example.com
pnpm source-delete 1
```

Deleting a city also deletes its sources.

Commands run on prod. Add `:dev` (for example `pnpm city-add:dev`) to use your local `locale-api`.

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

git remote add origin https://github.com/maksymiliankarol/locale-admin.git
git branch -M main
git push -u origin main
```

## Git daily

```bash
git status
git add .
git commit -m "message"
```
