// Stands in for src/app/lib/supabaseClient.ts when the app is built for the
// landing page. Same surface, but every table is an array in this tab: nothing
// is sent anywhere, and a reload puts the demo back as it was.
import { ME, tables, type Row } from "./seed";

const db = tables();
const user = { id: ME, email: "", created_at: "2026-04-05T12:00:00Z", app_metadata: {}, aud: "authenticated", user_metadata: { first_name: "Niki", full_name: "Niki Dunagin" } };
const session = { user, access_token: "demo", refresh_token: "demo", expires_in: 1e9, expires_at: 4e9, token_type: "bearer" };

type Test = (r: Row) => boolean;
const cmp = (a: any, b: any) => (a === b ? 0 : a == null ? 1 : b == null ? -1 : a < b ? -1 : 1);
const like = (v: any, p: string) => String(v ?? "").toLowerCase().includes(p.replace(/[%*"]/g, "").toLowerCase());

/** The PostgREST filter strings the app builds: col.op.value, or(...), and(...). */
function parse(expr: string): Test {
  const parts: string[] = [];
  let depth = 0, quoted = false, cur = "";
  for (const ch of expr) {
    if (ch === '"') quoted = !quoted;
    if (!quoted && ch === "(") depth++;
    if (!quoted && ch === ")") depth--;
    if (ch === "," && !depth && !quoted) { parts.push(cur); cur = ""; } else cur += ch;
  }
  if (cur) parts.push(cur);
  const tests = parts.map((p): Test => {
    const group = p.match(/^(and|or)\((.*)\)$/s);
    if (group) {
      const inner = group[2];
      return group[1] === "or" ? parse(inner) : all(inner);
    }
    const m = p.match(/^(\w+)\.(eq|lt|lte|gt|gte|ilike|like|is)\.(.*)$/s);
    if (!m) return () => false;
    const [, col, op] = m;
    const val = m[3].replace(/^"|"$/g, "");
    return (r) => {
      if (op === "ilike" || op === "like") return like(r[col], val);
      if (op === "is") return val === "null" ? r[col] == null : String(r[col]) === val;
      const c = cmp(String(r[col]), val);
      return op === "eq" ? c === 0 : op === "lt" ? c < 0 : op === "lte" ? c <= 0 : op === "gt" ? c > 0 : c >= 0;
    };
  });
  return (r) => tests.some((t) => t(r));
}
function all(inner: string): Test {
  const tests = inner.split(/,(?![^(]*\))/).map(parse);
  return (r) => tests.every((t) => t(r));
}

class Query implements PromiseLike<any> {
  private tests: Test[] = [];
  private orders: [string, boolean][] = [];
  private from?: number; private to?: number; private one = false; private head = false; private returning = false;
  constructor(private table: string, private op: "select" | "insert" | "upsert" | "update" | "delete" = "select", private payload?: any, private conflict = "id") {
    db[table] ??= [];
  }
  select(_cols?: string, o?: { head?: boolean }) { this.returning = true; this.head = !!o?.head; return this; }
  insert(p: any) { return new Query(this.table, "insert", p); }
  upsert(p: any, o?: { onConflict?: string }) { return new Query(this.table, "upsert", p, o?.onConflict); }
  update(p: any) { return new Query(this.table, "update", p); }
  delete() { return new Query(this.table, "delete"); }
  private where(t: Test) { this.tests.push(t); return this; }
  eq(c: string, v: any) { return this.where((r) => r[c] === v); }
  neq(c: string, v: any) { return this.where((r) => r[c] !== v); }
  in(c: string, v: any[]) { const s = new Set(v); return this.where((r) => s.has(r[c])); }
  is(c: string, v: any) { return this.where((r) => (r[c] ?? null) === v); }
  not(c: string, op: string, v: any) { return this.where((r) => (op === "is" ? (r[c] ?? null) !== v : r[c] !== v)); }
  lt(c: string, v: any) { return this.where((r) => cmp(r[c], v) < 0); }
  lte(c: string, v: any) { return this.where((r) => cmp(r[c], v) <= 0); }
  gt(c: string, v: any) { return this.where((r) => cmp(r[c], v) > 0); }
  gte(c: string, v: any) { return this.where((r) => cmp(r[c], v) >= 0); }
  ilike(c: string, v: string) { return this.where((r) => like(r[c], v)); }
  overlaps(c: string, v: any[]) { return this.where((r) => (r[c] ?? []).some((x: any) => v.includes(x))); }
  contains(c: string, v: any[]) { return this.where((r) => v.every((x) => (r[c] ?? []).includes(x))); }
  or(e: string) { return this.where(parse(e)); }
  order(c: string, o?: { ascending?: boolean }) { this.orders.push([c, o?.ascending !== false]); return this; }
  range(a: number, b: number) { this.from = a; this.to = b; return this; }
  limit(n: number) { this.from ??= 0; this.to = this.from + n - 1; return this; }
  abortSignal() { return this; }
  returns() { return this; }
  single() { this.one = true; return this; }
  maybeSingle() { this.one = true; return this; }

  private run() {
    const rows = db[this.table];
    const hit = (r: Row) => this.tests.every((t) => t(r));
    let out: Row[];
    if (this.op === "insert" || this.op === "upsert") {
      const keys = this.conflict.split(",");
      const now = new Date().toISOString();
      out = (Array.isArray(this.payload) ? this.payload : [this.payload]).map((p: Row) => {
        const old = this.op === "upsert" && rows.find((r) => keys.every((k) => r[k] === p[k]));
        if (old) return Object.assign(old, p);
        const row = { id: crypto.randomUUID?.() ?? String(Math.random()), created_at: now, updated_at: now, ...p };
        rows.push(row);
        return row;
      });
    } else {
      out = rows.filter(hit);
      if (this.op === "update") out.forEach((r) => Object.assign(r, this.payload));
      if (this.op === "delete") { const gone = new Set(out); rows.splice(0, rows.length, ...rows.filter((r) => !gone.has(r))); }
    }
    const count = out.length;
    if (this.orders.length) {
      out = [...out].sort((a, b) => { for (const [c, asc] of this.orders) { const d = cmp(a[c], b[c]); if (d) return asc ? d : -d; } return 0; });
    }
    if (this.from !== undefined) out = out.slice(this.from, this.to! + 1);
    out = out.map((r) => ({ ...r }));
    const data = this.head || (this.op !== "select" && !this.returning) ? null : this.one ? out[0] ?? null : out;
    return { data, error: null, count, status: 200 };
  }
  then(ok?: any, bad?: any): any { return Promise.resolve().then(() => this.run()).then(ok, bad); }
}

const off = { data: null, error: new Error("This is a demo, so nothing leaves the page.") };
const publicUrl = (path: string) => ({ data: { publicUrl: path } });

export const isSupabaseConfigured = true;
export const supabase: any = {
  auth: {
    getSession: async () => ({ data: { session }, error: null }),
    refreshSession: async () => ({ data: { session, user }, error: null }),
    getUser: async () => ({ data: { user }, error: null }),
    updateUser: async () => ({ data: { user }, error: null }),
    signOut: async () => ({ error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
  },
  from: (t: string) => new Query(t),
  rpc: async (fn: string) =>
    /^increment_|^set_collection_public/.test(fn) ? { data: null, error: null } : off,
  functions: { invoke: async () => off },
  storage: {
    from: () => ({
      createSignedUrl: async (path: string) => ({ data: { signedUrl: path }, error: null }),
      createSignedUrls: async (paths: string[]) => ({ data: paths.map((path) => ({ path, signedUrl: path, error: null })), error: null }),
      upload: async () => off, remove: async () => ({ data: [], error: null }), getPublicUrl: publicUrl,
    }),
  },
  channel: () => ({ on() { return this; }, subscribe() { return this; }, unsubscribe() {} }),
  removeChannel() {},
};
