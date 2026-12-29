# Website

The public site of [Vigente Protocol](../README.md), in Spanish, English and Portuguese, and two small
tools that read and issue reputation badges on Stellar testnet. Next.js, no database needed to run it.

## Run it

From the root of the repository, with Node 20 or later:

```bash
npm install
npm run dev
```

Open http://localhost:3000. The site works without any settings. The tools and the contact form need
some: copy `web/.env.local.example` to `web/.env.local` and fill in what you use. That file is never
committed.

## What is where

| Address | What it is | Code |
|---|---|---|
| `/es`, `/en`, `/pt` | The site. `/` leads to Spanish | `src/app/(site)/`, `src/components/site/` |
| `/passport` | Reads the reputation of any testnet account | `src/app/(tools)/passport/` |
| `/v3` | Calculates a score and issues a badge on testnet | `src/app/(tools)/v3/` |
| `/api/oracle/score-onchain` | The score of an account, from its public history | `src/services/horizon-scoring.ts` |
| `/api/mint-v3` | Signs a score and issues the badge. The server decides the score, not the caller | `src/services/mint-inputs.ts` |
| `/api/contact`, `/api/event` | The form, and a count of visits without cookies or personal data | `src/lib/contact.ts` |
| `/api/ping` | Says whether the database behind the form answers | `src/app/api/ping/route.ts` |

The texts are in `src/content/landing/`, one file per language with the same shape. The sculpture is
drawn from plain geometry in `src/lib/solid.ts`. The loan example uses the same formula as the contract,
in `src/lib/health.ts`.

## Before you send a change

From the root of the repository:

```bash
npm run test:web -w web
npm run lint
npm run build
```

Lint still reports problems in the older tools and scripts, and none in the site. Please do not add
new ones.

The tests check, among other things, that the three languages have the same pieces, that the page
says what is missing, that a request that was not saved is never reported as sent, and that no route
takes a score from the caller.

The tables for the form are in `supabase/landing.sql`. Without them the form shows an error and gives an
e-mail address instead. A scheduled job reads them four times a day
([site-check.yml](../.github/workflows/site-check.yml)), because Supabase pauses free projects that nobody
uses.
