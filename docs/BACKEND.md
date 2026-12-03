# Eatitude backend (replaces WordPress)

The website no longer reads from WordPress. Content, blog posts, form leads and
admin users live in **PostgreSQL**; images and uploaded files live in **S3** (or
any S3-compatible storage). Everything is edited at **`/admin`**.

## What the admin can change

| Admin menu | What it edits |
|---|---|
| Leads | Every contact/career form submission: status, notes, files, CSV export |
| Page text | Home, Contact and Careers page text, buttons and images |
| Sections & lists | Services, achievements, process steps, what we do, who we serve, trusted-by logos, job roles (Internal / External) |
| Blog posts / categories | Write, schedule, publish posts; cover image; SEO title, description, keywords |
| Media library | Upload images, edit alt text, delete unused images |
| Settings | Who receives form emails; send a test email; check configuration |
| Users | Add admins (full access) and editors (content only) |

About, service pages, the M pages, Privacy and Terms are still in code (phase 2).

## Environment variables

Set these on the server (Render → Environment), **never in git**.

| Variable | Required | Example / notes |
|---|---|---|
| `DATABASE_URL` | yes | `postgres://user:pass@host:5432/eatitude` (SSL is used unless the host is localhost) |
| `S3_BUCKET` | yes in production | `eatitude-media` (without it files go to `.data/uploads` on the server disk, which Render wipes on every deploy) |
| `S3_REGION` | yes with S3 | `ap-south-1` |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | yes with S3 | IAM user with `s3:PutObject`, `GetObject`, `DeleteObject` on the bucket |
| `S3_PUBLIC_URL` | optional | CDN/bucket URL for public images, e.g. `https://eatitude-media.s3.ap-south-1.amazonaws.com`. Without it images are served through `/media/…` |
| `S3_ENDPOINT` | optional | Only for non-AWS storage (Cloudflare R2, DigitalOcean Spaces, …) |
| `SMTP_HOST` | yes | `smtp.gmail.com` |
| `SMTP_PORT` | yes | `587` |
| `SMTP_USER` | yes | the Gmail address that sends |
| `SMTP_PASS` | yes | a Gmail **App Password** (not the account password) |
| `SMTP_FROM` | optional | `Eatitude Website <that-gmail-address>` |
| `NOTIFY_EMAILS` | optional | Fallback recipients, comma-separated. Normally set in Admin → Settings |
| `TURNSTILE_SECRET`, `NEXT_PUBLIC_TURNSTILE_KEY` | yes in production | Cloudflare Turnstile spam protection for the forms |

`WP_GRAPHQL_URL` is only needed to run the backup script; the website does not use it.

### S3 bucket

Files are stored under two prefixes:

- `public/…` holds website images. If you use `S3_PUBLIC_URL`, allow public read on this prefix only:

  ```json
  {
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow", "Principal": "*", "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::eatitude-media/public/*"
    }]
  }
  ```

- `private/…` holds CVs and applicant photos. Never make this public; admins
  download them through `/api/admin/files/…` after signing in.

## First-time setup

Run these from your computer with `DATABASE_URL` and the `S3_*` variables of
the **production** database and bucket in `.env.local`.

1. **Back up WordPress** (while it is still online):

   ```
   node scripts/wp-backup.mjs
   ```

   This writes `backups/wordpress-<date>/`, containing `data.json` (all pages,
   lists, posts, SEO and categories) and `media/` (every uploaded image). Keep a
   copy of this folder somewhere safe; it is gitignored.

2. **Import it.** This creates the tables and uploads the images to S3:

   ```
   node scripts/cms-import.mjs backups/wordpress-<date>
   ```

   It is safe to re-run. It will not overwrite anything edited in the admin
   unless you add `--force`.

3. **Create the first admin.** It asks for a password of at least 10 characters:

   ```
   node scripts/cms-user.mjs you@company.com "Your Name" --role admin
   ```

   Run the same command again to reset a forgotten password.

4. **Deploy.** The build reads the database, so `DATABASE_URL` must be set on
   Render *before* the build runs.

5. Sign in at `https://<site>/admin`. Open **Settings**, add the notification
   emails (up to 10) and press **Send test email**.

## Day-to-day

- Changes appear on the website immediately after **Save**.
- Form submissions are always saved in **Leads**, even if the email fails. The
  lead page shows whether the email was sent and the error if it was not.
- After 5 wrong passwords, sign-in is locked for 15 minutes for that email or IP.
- Sessions last 7 days. Changing a password or removing a user signs them out everywhere.

## Backups

Use your database provider's daily backups (Render Postgres and Neon both have
them) and S3 versioning on the bucket. For a portable copy:

```
pg_dump "$DATABASE_URL" > eatitude-$(date +%F).sql
```

## Where the code is

| Path | Purpose |
|---|---|
| `app/lib/cms/db.ts` | Connection + table definitions (created automatically) |
| `app/lib/cms/content.ts` | Reads used by the website (cached, refreshed on save) |
| `app/lib/cms/schema.ts` | Which lists/pages are editable and their fields |
| `app/lib/cms/auth.ts` | Passwords, sessions, lockout |
| `app/lib/cms/leads.ts`, `mail.ts` | Form handling and email |
| `app/lib/cms/storage.ts` | S3 / local file storage |
| `app/admin/(panel)/` | Admin screens and server actions |
| `scripts/` | `wp-backup`, `cms-import`, `cms-user` |
