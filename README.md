# Smile Dental Clinic Website

Premium full-stack website for **Smile Dental Clinic** (DHA Phase 1 / Defence Garden, Karachi), built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and MongoDB Atlas.

Design inspiration: [Dr. Rana Obaid Dental Surgery](https://drranaobaiddentalsurgery.com/) (structure & UX only — no content copied).

Client data sources:

- [InstaCare clinic profile](https://instacare.pk/hospitals/karachi/dha-phase-1/smile-dental-clinic?city=karachi)
- [Google Maps listing](https://www.google.com/maps/place/Smile+Dental+Clinic/@24.8453262,67.05411,17z)
- [Facebook page](https://www.facebook.com/profile.php?id=100083004717412)

---

## Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Lucide React
- **Backend:** Next.js Route Handlers (serverless)
- **Database:** MongoDB Atlas via Mongoose
- **Deploy target:** Vercel

---

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in values:

```bash
cp .env.example .env.local
```

Required variables:

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `ADMIN_EMAIL` | Basic Auth username for protected admin APIs |
| `ADMIN_PASSWORD_HASH` | bcrypt hash of the admin password |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (e.g. `http://localhost:3000`) |

Generate an admin password hash:

```bash
node -e "require('bcryptjs').hash('your-strong-password', 12).then(console.log)"
```

### 3. MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user and network access rule (allow your IP, or `0.0.0.0/0` for Vercel).
3. Copy the connection string into `MONGODB_URI`.
4. Prefer a database name such as `smile-dental` in the URI path.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

```bash
npm run dev      # development
npm run build    # production build
npm run start    # serve production build locally
npm run lint     # ESLint
```

---

## API routes

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/api/appointments` | Public | Create appointment request |
| `GET` | `/api/appointments` | Admin Basic Auth | List appointments |
| `PATCH` | `/api/appointments/[id]` | Admin Basic Auth | Update appointment status |
| `POST` | `/api/contact` | Public | Save contact message |

### Admin API example

```bash
curl -u "ADMIN_EMAIL:PLAIN_PASSWORD" https://YOUR_DOMAIN/api/appointments
```

```bash
curl -u "ADMIN_EMAIL:PLAIN_PASSWORD" \
  -X PATCH https://YOUR_DOMAIN/api/appointments/APPOINTMENT_ID \
  -H "Content-Type: application/json" \
  -d "{\"status\":\"confirmed\"}"
```

---

## Updating clinic content

All client-facing business data is centralized:

- `src/data/clinic.ts` — name, address, phone, hours, dentist, SEO
- `src/data/services.ts` — treatments
- `src/data/reviews.ts` — patient reviews (add genuine reviews only)
- `src/data/navigation.ts` — nav links & FAQs

**Do not invent reviews, phone numbers, hours, prices, or awards.** If a value is unverified, keep it marked pending in the config.

### Address note

- InstaCare / client brief: `S/415, Block 52, Defence Garden, DHA Phase 1`
- Google Maps listing: `Shop Number 510, Block 37, Defence Garden, DHA Phase 2` (same map pin)

Confirm the preferred public address with the client before launch marketing materials.

### Reviews note

Individual Google review texts were not reliably available without a paid API. The site shows the verified **5.0 / 4 reviews** aggregate and links to Google Maps. Add verbatim reviews to `src/data/reviews.ts` when the client provides them.

---

## Production build

```bash
npm run build
npm run start
```

---

## Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variables in the Vercel project settings:
   - `MONGODB_URI`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD_HASH`
   - `NEXT_PUBLIC_SITE_URL` → your production URL (e.g. `https://smiledental.vercel.app` or custom domain)
5. Deploy. Frontend + API routes ship together as serverless functions — no VPS, Docker, or separate Express server.
6. In MongoDB Atlas Network Access, allow Vercel/serverless access (`0.0.0.0/0` is common for serverless).

### Custom domain

1. In Vercel → Project → Settings → Domains, add your domain.
2. Update DNS as instructed by Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to `https://your-domain.com` and redeploy.

---

## Project structure

```text
src/
  app/                 # Pages + API routes
  components/          # UI (layout, home, forms, shared)
  data/                # Clinic configuration
  lib/                 # MongoDB, validation, auth, utils
  models/              # Mongoose models
```

---

## Security notes

- Admin appointment endpoints require HTTP Basic Auth.
- Secrets never belong in the repo — use `.env.local` / Vercel env vars.
- Public APIs validate input with Zod before writing to MongoDB.
