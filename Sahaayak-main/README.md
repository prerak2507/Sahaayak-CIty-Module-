This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment variables

Copy `.env.example` to `.env.local` and fill in your Firebase (client + admin), Gemini, and Sarvam keys. The demo login buttons on `/login` work without any backend, but seeding and the AI routes need these set.

## Seeding demo data

The public dataset (needs, NGOs, volunteers, platform stats) lives in Firestore. To populate an empty project with a functional demo dataset, run the dev server and hit the seed endpoint:

```bash
# seed only if the DB is empty
curl http://localhost:3000/api/seed

# wipe the demo collections (needs / ngos / volunteers) and re-seed
curl "http://localhost:3000/api/seed?force=1"
```

This requires the Firebase Admin env vars (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`).

## Firestore security rules (required for data to appear)

The browser reads Firestore directly. If the project's rules deny reads, every
dashboard and the stats bar render **0 / empty** with a `permission-denied`
error in the console — even when the database is fully seeded (the Admin SDK
seed bypasses rules). Deploy the included demo rules so the client can read:

```bash
# option A: Firebase CLI
firebase deploy --only firestore:rules

# option B: Firebase Console → Firestore Database → Rules → paste
#           the contents of firestore.rules → Publish
```

> `firestore.rules` is intentionally open for the demo. Lock it down before any
> real deployment (see the comments in the file).

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
