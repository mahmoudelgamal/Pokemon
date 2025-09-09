# Pokemon App (React + TypeScript)

A simple React app that:

- Fetches a list of Pokemon from a configurable API
- Persists the list to localStorage for quick subsequent loads
- Shows details for a selected Pokemon
- Uses only React, TypeScript, HTML and CSS Modules (no Redux or UI libs)

## Requirements

- Node 18+
- yarn

## Install

```bash
yarn install
```

## Run (with default API)

```bash
yarn dev
```

App runs at `http://localhost:5173`.

## Build

```bash
yarn build
yarn preview
```

## Tests and Coverage (>= 60%)

```bash
yarn test
yarn test:coverage
```

Coverage thresholds are enforced in `vite.config.ts`.

## Project Structure

- `src/App.tsx`: App shell toggling between list and detail
- `src/api/pokemon.ts`: Fetch-based API and localStorage persistence
- `src/components/*`: UI components and CSS modules
- `src/setupTests.ts`: Testing config

## Notes

- The app uses localStorage to persist the latest fetched list under key `pokemon_list_v1`.
- No external UI libraries or state managers are used.
