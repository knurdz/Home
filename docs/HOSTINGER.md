# Hostinger Next.js + MariaDB

This app runs in **server mode** with a MariaDB/MySQL CMS. Public pages read from the database with ISR (`revalidate = 60`); admin saves call `revalidatePath` for immediate updates.

## Local testing (XAMPP)

1. Start **MySQL** in XAMPP (MariaDB 10.4 on port 3306).
2. Copy `.env.example` to `.env` and `.env.local`. Set `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `UPLOAD_DIR=./uploads`.
3. Run:

```bash
npm install
npm run db:setup
npm run db:migrate
npm run media:migrate-files   # copy public media → ./uploads (not in git)
npm run db:seed               # paths in DB use /uploads/…
npm run dev
```

If the database already has old `/banner/…` paths, run `npm run media:migrate` (files + `media:rewrite-db`) instead of only seeding.

4. Sign in at [http://localhost:3000/login](http://localhost:3000/login) (not linked in site nav).
5. Inspect data in phpMyAdmin: [http://localhost/phpmyadmin](http://localhost/phpmyadmin), database `knurdz`.

If `prisma migrate` fails on older MariaDB (`mysql.proc`), the repo uses `npm run db:migrate`, which applies `prisma/sql/init.sql`.

## Hostinger production

1. Create a **Node.js** app from the GitHub repo (Next.js, Node 20+). **Build command:** `npm run build` (uses **webpack**, not Turbopack — shared hosting often breaks Turbopack on `globals.css`). **Start:** `npm run start`. If the host runs `npm install --omit=dev`, ensure install includes dev deps for the build step, or rely on Tailwind/PostCSS already listed in `dependencies`.
2. Create **MySQL** on Hostinger and link it to the app. Ensure `DATABASE_URL` uses host `127.0.0.1`.
3. Environment variables (minimum):

| Variable | Notes |
|----------|--------|
| `DATABASE_URL` | Often set by Hostinger when MySQL is attached |
| `AUTH_SECRET` | Long random string |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | For initial seed |
| `UPLOAD_DIR` | Persistent path **outside** `hbuilds` / `public_html`, e.g. `~/domains/knurdz.org/uploads` |
| `NEXT_PUBLIC_SITE_URL` | `https://knurdz.org` |
| SMTP vars | Contact / join-us forms |

4. On first deploy (SSH or one-off command): `npm run db:migrate` and `npm run db:seed` if the database is empty.
5. Do **not** store bulk media in git or inside the deploy folder. Copy assets into **`UPLOAD_DIR`** (rsync/zip). Locally: `npm run media:migrate-files` copies from `public/{banner,gallery,events,images,partner-logos,team}` then `npm run media:rewrite-db` (or `npm run media:migrate`). Fresh seeds rewrite paths to `/uploads/...` automatically; run **migrate-files** before **db:seed** on a new machine.
6. Keep only favicons and `public/logo/` in the repo; site images use `/uploads/...` served by the upload route.
7. After verification, point the domain away from Vercel to Hostinger.

## Admin

- `/login` — email + password, rate-limited, httpOnly session cookie.
- `/admin` — content CRUD, media upload, site JSON settings, password change.
- `robots.txt` disallows `/login` and `/admin`.