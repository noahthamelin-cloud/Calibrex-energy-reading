// Admin API. Checks the PIN, then returns every lead in this site's Blobs store.
// Env vars: ADMIN_PIN (what the coach types to sign in), COACH_SLUG, optional COACH_NAME.
const { getStore, connectLambda } = require("@netlify/blobs");
const json = (status, body) => ({ statusCode: status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify(body) });

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "POST only" });
  try { if (event.blobs) connectLambda(event); } catch (e) {}
  const { ADMIN_PIN, COACH_SLUG, COACH_NAME } = process.env;
  if (!ADMIN_PIN) return json(500, { error: "Admin is not configured. Set ADMIN_PIN." });
  let p; try { p = JSON.parse(event.body || "{}"); } catch (e) { return json(400, { error: "Bad JSON" }); }
  const pin = String(p.pin || "").trim();
  if (!pin || pin !== String(ADMIN_PIN)) {
    await new Promise(r => setTimeout(r, 600)); // slow down guessing
    return json(401, { error: "That PIN isn\u2019t right." });
  }
  /* Admin actions behind the same PIN (ported from the Kayla build, Nov 30 2026). */
  const one = async (fn) => {
    const id = String(p.id || ""); if (!/^[\w-]{10,60}$/.test(id)) return json(400, { error: "Bad lead id" });
    try { const store = getStore("leads"); const row = await store.get(id, { type: "json" }); if (!row) return json(404, { error: "That lead is already gone." });
      return await fn(store, id, row);
    } catch (e) { return json(502, { error: "Could not update the lead", detail: String(e.message || e) }); }
  };
  if (p.action === "followed") return one(async (store, id, row) => {   // Etienne has messaged this lead (on) or undoes it (off)
    const VIA = ["text", "email", "whatsapp", "instagram", "call"];
    if (p.on) {
      row.followed_at = row.followed_at || new Date().toISOString();
      if (Array.isArray(p.via)) row.followed_via = p.via.filter(v => VIA.includes(v));
      if (p.addVia && VIA.includes(p.addVia)) row.followed_via = [...new Set([...(row.followed_via || []), p.addVia])];
      const n = parseInt(p.step, 10); if (n >= 1 && n <= 6) { row.sent = row.sent || {}; row.sent[n] = row.sent[n] || new Date().toISOString(); }   // V2: which follow-up text went out
    }
    else { delete row.followed_at; delete row.followed_via; }
    await store.setJSON(id, row); return json(200, { lead: row });
  });
  if (p.action === "booked") return one(async (store, id, row) => {   // booked through a DM, or on another device: mark (or unmark) by hand
    row.events = row.events || {};
    if (p.on) { if (!row.events.booked) { row.events.booked = new Date().toISOString(); row.booked_by_hand = true; } }
    else { delete row.events.booked; delete row.booked_by_hand; }
    await store.setJSON(id, row); return json(200, { lead: row });
  });
  if (p.action === "client") return one(async (store, id, row) => {   // V2: became a client, with what they paid
    if (p.on) { const amt = Math.max(0, Math.min(1e7, Math.round(Number(p.amount) || 0))); row.client = { at: (row.client || {}).at || new Date().toISOString(), amount: amt }; }
    else delete row.client;
    await store.setJSON(id, row); return json(200, { lead: row });
  });
  if (p.action === "delete") return one(async (store, id) => { await store.delete(id); return json(200, { deleted: id }); });

  try {
    const store = getStore("leads");   // default consistency: classic functions cannot do strong reads
    const { blobs } = await store.list();
    const keys = blobs.map(b => b.key).sort().reverse().slice(0, 2000);   // newest first (keys start with the timestamp)
    const leads = (await Promise.all(keys.map(k => store.get(k, { type: "json" }).catch(() => null)))).filter(Boolean);
    return json(200, { coach: { slug: COACH_SLUG || "coach", name: COACH_NAME || COACH_SLUG || "Leads" }, leads });
  } catch (e) { return json(502, { error: "Could not read the leads store: " + String(e.message || e) }); }
};
