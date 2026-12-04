import "server-only";
import fs from "node:fs";
import { Pool, type PoolClient, type QueryResultRow } from "pg";

/**
 * PostgreSQL connection (DATABASE_URL). One pool per server process; the
 * schema is created on first use, so a fresh database needs no manual setup.
 */
const globalForDb = globalThis as unknown as { cmsPool?: Pool; cmsReady?: Promise<void> };

/**
 * Connection settings for DATABASE_URL (local PostgreSQL or AWS RDS).
 * - localhost or `sslmode=disable`: no SSL.
 * - anything else (RDS): encrypted. `sslmode` is removed from the URL because
 *   `pg` would otherwise turn `sslmode=require` into full certificate checking
 *   and fail on Amazon's CA. Set DATABASE_CA_FILE to the RDS bundle
 *   (global-bundle.pem) to verify the certificate as well.
 */
export const dbConfig = (url: string) => {
  const local = /\/\/([^@/]*@)?(localhost|127\.0\.0\.1)(:|\/|$)/.test(url) || /sslmode=disable/.test(url);
  const connectionString = url.replace(/([?&])sslmode=[^&]*&?/, "$1").replace(/[?&]$/, "");
  if (local) return { connectionString, ssl: undefined };
  const caFile = process.env.DATABASE_CA_FILE;
  const ssl = caFile ? { ca: fs.readFileSync(caFile, "utf8"), rejectUnauthorized: true } : { rejectUnauthorized: false };
  return { connectionString, ssl };
};

export const pool = (): Pool => {
  if (!globalForDb.cmsPool) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    globalForDb.cmsPool = new Pool({ ...dbConfig(url), max: 5 });
  }
  return globalForDb.cmsPool;
};

export const SCHEMA = `
create table if not exists cms_content (
  key text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by int
);
create table if not exists cms_categories (
  id serial primary key,
  name text not null,
  slug text not null unique,
  description text not null default ''
);
create table if not exists cms_posts (
  id serial primary key,
  slug text not null,
  title text not null,
  status text not null default 'draft',
  date_gmt timestamptz,
  modified_gmt timestamptz,
  excerpt text not null default '',
  featured_image jsonb,
  seo jsonb not null default '{}',
  category_ids int[] not null default '{}',
  blocks jsonb not null default '[]',
  created_at timestamptz not null default now()
);
create table if not exists cms_media (
  id serial primary key,
  key text not null unique,
  url text not null,
  alt text not null default '',
  title text not null default '',
  mime text,
  size int,
  created_at timestamptz not null default now()
);
create table if not exists cms_leads (
  id serial primary key,
  type text not null,
  data jsonb not null,
  files jsonb not null default '[]',
  status text not null default 'new',
  notes text not null default '',
  email_sent boolean not null default false,
  email_error text,
  created_at timestamptz not null default now()
);
create index if not exists cms_leads_created on cms_leads (created_at desc);
create table if not exists cms_users (
  id serial primary key,
  email text not null unique,
  name text not null default '',
  password_hash text not null,
  role text not null default 'editor',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  last_login timestamptz
);
create table if not exists cms_sessions (
  token_hash text primary key,
  user_id int not null references cms_users(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create table if not exists cms_settings (
  key text primary key,
  value jsonb not null
);
create table if not exists blog_posts (
  id text primary key default gen_random_uuid()::text,
  legacy_id int unique,
  title text not null,
  slug text not null unique,
  meta_title text,
  meta_description text,
  canonical_url text,
  og_image text,
  category text not null default 'General',
  tags text[] not null default '{}',
  author_name text not null default 'Chef Koushik S',
  author_title text,
  author_avatar text,
  author_url text,
  cover_image text,
  cover_image_alt text,
  published_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  read_time text not null default '~5 min read',
  word_count int not null default 0,
  is_published boolean not null default false,
  is_featured boolean not null default false,
  excerpt text,
  content text not null default '',
  faqs jsonb,
  comparison_tables jsonb,
  cta_title text,
  cta_description text,
  cta_button_text text,
  cta_button_url text,
  show_sidebar_form boolean not null default true,
  location text default 'Chennai, India',
  publisher_name text default 'Eatitude',
  schema_type text not null default 'Article',
  views int not null default 0
);
create index if not exists blog_posts_category on blog_posts (category);
create index if not exists blog_posts_published on blog_posts (is_published, published_at);
`;

/** Any fixed number; all processes creating tables take the same lock. */
export const SCHEMA_LOCK = 724_119_001;

/**
 * Creates missing tables. Runs under a transaction-scoped advisory lock so
 * that many processes starting at once (the build runs ~50 workers) do not
 * race on "create table if not exists", which Postgres does not make atomic.
 */
async function applySchema() {
  const c = await pool().connect();
  try {
    await c.query("begin");
    await c.query("select pg_advisory_xact_lock($1)", [SCHEMA_LOCK]);
    await c.query(SCHEMA);
    await c.query("commit");
  } catch (e) {
    await c.query("rollback").catch(() => {});
    throw e;
  } finally {
    c.release();
  }
}

export const ready = (): Promise<void> => {
  if (!globalForDb.cmsReady) {
    globalForDb.cmsReady = applySchema()
      .catch((e) => {
        globalForDb.cmsReady = undefined;
        throw e;
      });
  }
  return globalForDb.cmsReady;
};

export async function query<T extends QueryResultRow = QueryResultRow>(text: string, params: unknown[] = []): Promise<T[]> {
  await ready();
  const res = await pool().query<T>(text, params);
  return res.rows;
}

export async function one<T extends QueryResultRow = QueryResultRow>(text: string, params: unknown[] = []): Promise<T | null> {
  return (await query<T>(text, params))[0] ?? null;
}

export async function tx<T>(fn: (c: PoolClient) => Promise<T>): Promise<T> {
  await ready();
  const c = await pool().connect();
  try {
    await c.query("begin");
    const out = await fn(c);
    await c.query("commit");
    return out;
  } catch (e) {
    await c.query("rollback");
    throw e;
  } finally {
    c.release();
  }
}
