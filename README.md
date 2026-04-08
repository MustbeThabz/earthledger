# EarthLedger

EarthLedger is a full-stack carbon footprint tracker built with Next.js, React, and MongoDB. It helps users log daily activities, understand where their emissions come from, and build more sustainable habits through dashboards, insights, and lightweight community features.

## Features

- Log transport, food, and energy activities with automatic CO2 calculations
- View dashboard summaries and emissions breakdowns by category
- Track weekly sustainability goals
- Explore trends and insights based on recorded activity
- Compare usage through a simple community leaderboard
- Create accounts and sign in with app-managed MongoDB-backed authentication
- Use the app locally with MongoDB Atlas or a local MongoDB instance

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS v4
- MongoDB
- Recharts
- shadcn/ui
- TypeScript

## Environment

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
```

Example Atlas connection string:

```env
MONGODB_URI=mongodb+srv://earthledger_app:your_password@cluster0.example.mongodb.net/earthledger?retryWrites=true&w=majority&appName=Cluster0
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- MongoDB Atlas or a local MongoDB server

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

Open:

```text
http://127.0.0.1:3001
```

If port `3000` is free on your machine, Next.js may use that instead.

## Build

```bash
pnpm build
pnpm start
```

## Project Structure

```text
app/
  api/
    activities/
    auth/
    community/
    profile/
  auth/
  community/
  dashboard/
  getting-started/
  insights/
  settings/
components/
  charts/
  ui/
lib/
  api.ts
  auth.ts
  mongodb.ts
```

## Data Model

EarthLedger currently uses MongoDB collections such as:

- `users`
  Stores email, hashed password, display name, weekly goal, and timestamps.

- `sessions`
  Stores hashed session tokens and expiry metadata for cookie-based auth.

- `activities`
  Stores user activity logs including category, quantity, unit, emissions factor, total emissions, and timestamps.

## Deployment Notes

For deployment, configure `MONGODB_URI` in your hosting platform environment variables. The app can run on platforms that support Next.js and Node.js, including:

- Vercel
- Railway
- Render
- Self-hosted Node.js environments

## Security Notes

- Do not commit `.env.local`
- Rotate secrets if they were ever shared
- Restrict MongoDB Atlas IP access where possible
- Use a dedicated database user for the application

## Roadmap

- Better onboarding and goal coaching
- More polished charts and dashboard views
- Cleaner deployment setup
- Export and reporting features
- Improved multi-user community views

## License

MIT
