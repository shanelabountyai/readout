// Seed the HubSpot DEMO portal with readout's synthetic E01 records (fixtures/seed/hubspot-seed.json).
//
//   Run from the repo root.
//   Dry run (reads only, writes nothing):
//     HUBSPOT_SEED_TOKEN=... node scripts/live-run/seed-hubspot-demo.js --portal <demo portal id> --seed <path to hubspot-seed.json>
//   Create the records:
//     HUBSPOT_SEED_TOKEN=... node scripts/live-run/seed-hubspot-demo.js --portal <demo portal id> --seed <path> --apply
//
// Safety:
// - The token comes from an environment variable only. Never put it in a file.
// - Use a SEPARATE write-capable token on the demo portal. Never give hubspot-demo-readonly a write scope.
// - It refuses to run unless the token's portal id equals --portal.
// - It refuses to run if any seed contact email already exists (so a second run cannot duplicate), unless --force.
// - It sends only each record's "properties"; the "intended" history is computed by HubSpot and cannot be set.
// - Every deal and task is named "[demo] ..."; every contact is on a .example domain.
// Node 18+ (built-in fetch). No dependencies.

"use strict";
const { readFileSync, writeFileSync } = require("node:fs");

const BASE = process.env.HUBSPOT_BASE_URL || "https://api.hubapi.com"; // override only for testing
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };

const token = process.env.HUBSPOT_SEED_TOKEN;
const portal = opt("--portal");
const seedPath = opt("--seed") || "fixtures/seed/hubspot-seed.json";
const apply = flag("--apply");
const force = flag("--force");

function die(msg) { console.error(`STOP: ${msg}`); process.exit(1); }
if (!token) die("set HUBSPOT_SEED_TOKEN in the environment (a write-capable token on the DEMO portal).");
if (!portal) die("pass --portal <demo portal id> (HubSpot: Settings > Account defaults, or the number in the portal URL).");

const seed = JSON.parse(readFileSync(seedPath, "utf8"));
const pick = (list) => list.map((r) => ({ properties: r.properties }));
const deals = pick(seed.deals), contacts = pick(seed.contacts), tasks = pick(seed.tasks);

// Local guard: refuse anything that is not plainly demo data.
for (const d of deals) if (!d.properties.dealname?.startsWith("[demo]")) die(`deal without [demo]: ${d.properties.dealname}`);
for (const t of tasks) if (!t.properties.hs_task_subject?.startsWith("[demo]")) die(`task without [demo]: ${t.properties.hs_task_subject}`);
for (const c of contacts) if (!/\.example$/.test(c.properties.email || "")) die(`contact not on .example: ${c.properties.email}`);

async function hs(method, path, body) {
  const res = await fetch(BASE + path, {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json; try { json = JSON.parse(text); } catch { json = { raw: text }; }
  if (!res.ok) die(`${method} ${path} -> HTTP ${res.status}: ${json.message || text.slice(0, 300)}`);
  return json;
}

async function main() {
const acct = await hs("GET", "/account-info/v3/details");
if (String(acct.portalId) !== String(portal)) die(`token is for portal ${acct.portalId}, not ${portal}. Wrong token or wrong portal.`);
console.log(`Portal ${acct.portalId} confirmed.`);

const emails = contacts.map((c) => c.properties.email);
let existing = 0;
for (let i = 0; i < emails.length; i += 100) {
  const r = await hs("POST", "/crm/v3/objects/contacts/search", {
    filterGroups: [{ filters: [{ propertyName: "email", operator: "IN", values: emails.slice(i, i + 100) }] }],
    limit: 1,
  });
  existing += r.total || 0;
}
if (existing > 0 && !force) die(`${existing} seed contact(s) already exist on this portal. It looks seeded already; re-running would duplicate deals and tasks. Use --force only if you mean it.`);

console.log(`To create: ${contacts.length} contacts, ${deals.length} deals, ${tasks.length} tasks (seed ${seed.basedOn}, report week ${seed.reportWeek}).`);
if (!apply) { console.log("Dry run: nothing written. Add --apply to create them."); process.exit(0); }

const created = {};
for (const [type, list] of [["contacts", contacts], ["deals", deals], ["tasks", tasks]]) {
  created[type] = [];
  for (let i = 0; i < list.length; i += 100) {
    const r = await hs("POST", `/crm/v3/objects/${type}/batch/create`, { inputs: list.slice(i, i + 100) });
    created[type].push(...r.results.map((x) => x.id));
  }
  console.log(`Created ${created[type].length} ${type}.`);
}
writeFileSync("seed-result.json", JSON.stringify({ portalId: acct.portalId, createdAt: new Date().toISOString(), ids: created }, null, 2));
console.log("Ids written to seed-result.json (ids only). Next: check createdate on one deal and one contact (LIVE-CHECKLIST item 4).");
}

main().catch((e) => die(e.message));
