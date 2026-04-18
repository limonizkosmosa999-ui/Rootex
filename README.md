# Rootex (MVP)

Mobile-first MVP web app for a digital agricultural platform connecting **farmers**, **buyers**, and (placeholder) **logistics providers**.

## Tech stack (strict)

- **Frontend**: Next.js (App Router) + React
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Auth + Firestore)
- **Hosting**: Vercel

## Features shipped

- **Auth**: email/password login + signup (minimal strictness)
- **Roles**: `farmer` / `buyer` / `logistics` stored in Firestore `users/{uid}`
- **Farmer dashboard**:
  - Home: buyer requests feed (`requests`) with Respond + Save
  - Search: tabs scaffolded (Farmers/Companies/Logistics)
  - Create Listing: saves to `listings`
  - Messages: simple Firestore-backed sender view (`messages`)
  - Profile: avatar placeholder, name/address, role switch, listings list
- **Buyer dashboard**:
  - Home: farmer listings feed (`listings`) with Message + Save
  - Logistics: **in development**
  - Create Request: saves to `requests`
  - Messages + Profile
- **AI Agronomist**: floating button, chat UI, **static answers** + placeholder hint for API key
- **Seed data**: `/seed` page creates dummy docs for quick testing

## Firestore collections

Collections used:

- `users`
- `listings`
- `requests`
- `messages`
- `saved`

Every document includes **`userId`** (per requirement).

## Local setup

### 1) Install dependencies

```bash
npm install
```

### 2) Create Firebase project

In Firebase Console:

- Enable **Authentication → Email/Password**
- Create a **Firestore** database

### 3) Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in the values from Firebase project settings (Web App config).

### 4) Run

```bash
npm run dev
```

Open `http://localhost:3000`.

## Usage notes

- After login, Rootex redirects you based on role:
  - farmer → `/farmer/home`
  - buyer → `/buyer/home`
- You can switch role on the **Profile** screen (for MVP testing).
- Create dummy data at `http://localhost:3000/seed`.

## Vercel deployment

- Import the repo into Vercel
- Add the same Firebase env vars as in `.env.local` (Project → Settings → Environment Variables)
- Deploy

## Next steps (recommended)

- Messages: build proper 2-way threads (conversationId + participants + read receipts)
- Saved: show saved items screen
- Search: role-based user search + filters
- Logistics: provider directory + booking flow
