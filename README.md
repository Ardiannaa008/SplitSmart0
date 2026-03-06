# ⚡ SplitSmart

A modern web app to split and track shared expenses with friends, roommates, and groups.

## Features

- 🔐 Firebase Authentication — secure login & signup
- 👥 Create groups and invite members by email
- 💸 Add expenses and split them equally
- 📊 Dashboard showing who owes what at a glance
- ✅ Settle up balances with one click
- 💾 Data persists across sessions per user account

## Tech Stack

- **React** + **Vite**
- **Firebase Authentication**
- **localStorage** for data persistence
- Custom dark CSS design system (navy, purple, emerald)

## Getting Started

```bash
git clone https://github.com/YOUR_USERNAME/splitsmart.git
cd splitsmart
npm install
cp .env.example .env   # add your Firebase config
npm run dev
```

## Environment Variables

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

> ⚠️ Never commit your `.env` file.



---

Built by **[Ardiana]** · _Your expenses, split smart._ ⚡