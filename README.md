# Beacn

Beacn is a Bags-native creator discovery and launch intelligence app.

## Run locally

In Windows PowerShell, Command Prompt, or your project root terminal:

```bash
npm install
npm run dev
```

## Live data

Create a `.env` file in the project root:

```env
BAGS_API_KEY=your_bags_api_key_here
```

Then stop and restart the dev server.

## What is wired

The current app keeps the Figma UI and loads live Bags data into:

- Discover
- Trending
- Watchlist
- Project Detail
- Creator Profile
- Dashboard
- Settings persistence

The live data path uses the Bags launch feed and enriches each launch with creator, lifetime fee, and claim data when available. If the key is missing or Bags fails, the app falls back to mock data and shows a visible mode chip in the header.


## Why the proxy exists
Bags blocks direct browser requests from localhost with `Origin not allowed`. This app now sends Bags requests through the local Vite dev server proxy at `/api/bags`, which injects your API key server-side.
