# Eatitude backend (replaces WordPress)

The website no longer reads from WordPress. Content, blog posts, form leads and
admin users live in **PostgreSQL**; images and uploaded files live in **S3** (or
any S3-compatible storage). Everything is edited at **`/admin`**.

## What the admin can change

| Admin menu | What it edits |
|---|---|
| Leads | Every contact, career and blog Enquire Now submission: status, notes, files, CSV export |
| Page text | Home, Contact and Careers page text, buttons and images |
| Sections & lists | Services, achievements, process steps, what we do, who we serve, trusted-by logos, job roles (Internal / External) |
| Blog | Articles (Markdown, schedule, publish, preview), Categories, and the Enquire Now form. See [Blog](#blog) |
| Media library | Upload images, edit alt text, delete unused images |
| Settings | Who receives form emails; send a test email; check configuration |
| Users | Add admins (full access) and editors (content only) |

About, service pages, the M pages, Privacy and Terms are still in code (phase 2).

## Environment variables

Set these on the server (Render → Environment), **never in git**.

| Variable | Required | Example / notes |
|---|---|---|
| `DATABASE_URL` | yes | Production (AWS RDS): `postgres://user:pass@eatitude.xxxx.ap-south-1.rds.amazonaws.com:5432/eatitude`. Local: `postgres://eatitude:…@localhost:5432/eatitude`. SSL is used automatically for anything but localhost; a `?sslmode=…` in the URL is ignored. If the password has symbols like `@ : / # ?`, URL-encode them (`@` → `%40`) |
| `DATABASE_CA_FILE` | optional | Path to Amazon's `global-bundle.pem` to also verify the RDS certificate |
| `S3_BUCKET` | yes in production | `eatitude-media` (without it files go to `.data/uploads` on the server disk, which Render wipes on every deploy) |
| `S3_REGION` | yes with S3 | `ap-south-1` |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | yes with S3 | IAM user with `s3:PutObject`, `GetObject`, `DeleteObject` on the bucket |
| `S3_PUBLIC_URL` | optional | CDN/bucket URL for public images, e.g. `https://eatitude-media.s3.ap-south-1.amazonaws.com`. Without it images are served through `/media/…` |
| `S3_ENDPOINT` | optional | Only for non-AWS storage (Cloudflare R2, DigitalOcean Spaces, …) |
| `RESEND_API_KEY` | yes on Render (or SMTP below) | API key from resend.com → API Keys. Email goes over HTTPS, which works on Render's free plan (it blocks SMTP ports). When set, SMTP is not used |
| `MAIL_FROM` | with Resend | `Eatitude Website <website@eatitude.com>`: an address on a domain verified in Resend → Domains. Without it Resend's test sender is used, which only delivers to your own Resend account address |
| `SMTP_HOST` | without Resend | `smtp.gmail.com` |
| `SMTP_PORT` | without Resend | `587` |
| `SMTP_USER` | without Resend | the Gmail address that sends |
| `SMTP_PASS` | without Resend | a Gmail **App Password** (not the account password) |
| `SMTP_FROM` | optional | `Eatitude Website <that-gmail-address>` |
| `NOTIFY_EMAILS` | optional | Fallback recipients, comma-separated. Normally set in Admin → Settings |
| `TURNSTILE_SECRET`, `NEXT_PUBLIC_TURNSTILE_KEY` | yes in production | Cloudflare Turnstile spam protection for the forms |
| `BLOG_LEAD_WEBHOOK_URL` | optional | Blog Enquire Now leads are also POSTed here as JSON (`name, email, phone, interest, blogSlug, source, timestamp`), e.g. a Zapier or Google Apps Script hook |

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

## Local PostgreSQL (development)

1. Create a user and database once (psql asks for the `postgres` password):

   ```
   "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -h localhost -c "CREATE ROLE eatitude LOGIN PASSWORD 'pick-a-password'" -c "CREATE DATABASE eatitude OWNER eatitude"
   ```

2. In `.env.local`: `DATABASE_URL=postgres://eatitude:pick-a-password@localhost:5432/eatitude`
3. Run `cms-import` and `cms-user` as in *First-time setup*. Leave `S3_*` unset
   locally; files then go to `.data/uploads`.

## Moving to AWS RDS PostgreSQL (go-live)

Copy the local database as it is. Do not re-import from WordPress, which would
lose the edits made in the admin since then.

1. AWS Console → **RDS → Create database**:
   - Engine: PostgreSQL 16 or newer. Template: Free tier or Production.
   - DB instance identifier `eatitude`, master username e.g. `eatitude_admin`, and a password.
   - Connectivity: **Public access = Yes** (Render connects over the internet).
   - Additional configuration → **Initial database name = `eatitude`**.
   - Backups: keep automated backups on (7 days or more).

   Then open the instance's **VPC security group → Inbound rules** and allow
   PostgreSQL (5432) from your computer's IP, for the copy, and from your Render
   service's outbound IPs (Render → service → Connect → Outbound). Copy the
   **Endpoint** from the instance page; that is the host in `DATABASE_URL`.
2. Copy the data:

   ```
   pg_dump -Fc --no-owner --no-acl "postgres://eatitude:…@localhost:5432/eatitude" -f eatitude.dump
   pg_restore --no-owner --no-acl -d "postgres://<user>:<pass>@<rds-endpoint>:5432/eatitude?sslmode=require" eatitude.dump
   ```

3. Copy the local images to S3 under the same keys:
   `aws s3 sync .data/uploads/public s3://<bucket>/public` and
   `aws s3 sync .data/uploads/private s3://<bucket>/private`.
4. Set the server's `DATABASE_URL` to the RDS URL, plus the `S3_*` variables, and deploy.
   SSL to RDS is turned on automatically for any non-localhost host.

## Day-to-day

- Changes appear on the website immediately after **Save**.
- Form submissions are always saved in **Leads**, even if the email fails. The
  lead page shows whether the email was sent and the error if it was not.
- After 5 wrong passwords, sign-in is locked for 15 minutes for that email or IP.
- Sessions last 7 days. Changing a password or removing a user signs them out everywhere.

## Blog

Admin → **Blog** has three tabs: **Articles**, **Categories** (`?tab=categories`)
and **Enquire Now form** (`?tab=form`). New articles start as drafts.

| Address | Shows |
|---|---|
| `/blogs` | Category cards (only active categories with published articles) |
| `/blogs/<category>` | Articles in a category |
| `/blog/<category>/<article>` | The article (canonical address) |
| `/blog/<article>` | Redirects to the canonical address |
| `/blog/<id>/<slug>` | Old WordPress addresses, redirect (301) |
| `…?preview=true` | Draft preview, only when signed in to the admin (never indexed) |

Article format (Markdown): 1–3 intro paragraphs, then a `## Quick Answer`
section, `##` main sections (they become "In this guide"), `###` sub-points,
pipe tables, `![caption](url)` images, and `## FAQs` with each question as
`### Question?`. The editor has a cheat-sheet.

Categories are stored by name on each article. Renaming a category renames it on
its articles; deleting one that still has articles asks where to move them.

The Enquire Now form saves to **Leads** (type "Blog") and emails the usual
recipients. It has a hidden honeypot field and a limit of 5 enquiries per IP
per 10 minutes.

Scripts (use the `DATABASE_URL` in `.env.local`/`.env`, or one set in the shell):

```
npm run blog:migrate               # copy WordPress-era posts/categories into the blog (once; --force to redo)
npm run blog:seed                  # add a sample article as a draft (--publish, --force)
npm test                           # unit tests (Markdown parser, categories, form, validation)
npm run test:api                   # API tests against a running site (BASE_URL, default http://localhost:3000)
```

To run the migration on the production database from your PC:

```
DATABASE_URL="<production url>" npm run blog:migrate
```

## Backups

RDS automated backups (point-in-time restore) plus S3 versioning on the bucket.
For a portable copy:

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
| `app/lib/blog/` | Blog: store (database), Markdown sections, SEO, API helpers |
| `app/api/admin/blogs`, `app/api/public/blogs`, `…/blog-categories`, `…/blog-enquiry-form` | Blog API |
| `app/components/blog/` | Blog page components and styles |
| `scripts/` | `wp-backup`, `cms-import`, `cms-user`, `blog-migrate`, `blog-seed`, `blog-api-test` |
