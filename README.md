# Shaik Ayub | Portfolio

One-page portfolio built with Next.js, TypeScript and Tailwind CSS.

## Run it

```bash
npm install        # also runs `prisma generate`
npm run dev
```

## Edit your content

Everything you'd normally change is in `data.ts`: your links, education,
skills and project details. Screenshots live in `public/`.

## Contact form

Messages are saved to a Postgres database through Prisma.

1. Add `DATABASE_URL` to `.env.local` (and to your Vercel project settings).
2. Create the table once: `npx prisma db push`
3. Read messages with `npx prisma studio`.

If the database is unreachable, the form shows an error with your email
address instead of failing silently.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```
