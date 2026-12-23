// Marks a lead after the reading: video watched (how far and for how long), furthest section reached,
// tapped the fit button, clicked book, booked. Called by the results page with the lead id that submit returned.
// Ported from the Kayla build (Nov 2026). Env: COACH_SLUG. Only these events, only for a lead that already exists.
const { getStore, connectLambda } = require("@netlify/blobs");
const EVENTS = new Set(["video_play", "watch", "watchtime", "seen", "fit_click", "book_click", "booked", "top_book_click", "returned"]);
const VIDS = new Set(["result", "closing"]);
const res = (c, b) => ({ statusCode: c, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify(b) });

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return res(405, { error: "POST only" });
  try { if (event.blobs) connectLambda(event); } catch (e) {}
  let p; try { p = JSON.parse(event.body || "{}"); } catch (e) { return res(400, { error: "Bad JSON" }); }
  const { COACH_SLUG } = process.env;
  if (COACH_SLUG && p.coach && p.coach !== COACH_SLUG) return res(403, { error: "Wrong site" });
  const id = String(p.id || ""), ev = String(p.ev || ""), v = String(p.v || "");
  if (!/^[\w-]{10,60}$/.test(id) || !EVENTS.has(ev)) return res(400, { error: "Bad request" });
  try {
    const store = getStore("leads");
    const row = await store.get(id, { type: "json" });
    if (!row) return res(404, { error: "No such lead" });
    const now = new Date().toISOString();
    if (ev === "watch" || ev === "watchtime" || ev === "video_play") {
      if (!VIDS.has(v)) return res(400, { error: "Bad video" });
      row.video = row.video || {}; const w = row.video[v] = row.video[v] || {};
      if (ev === "video_play") { if (!w.play) { w.play = now; await store.setJSON(id, row); } return res(200, { ok: true }); }
      if (ev === "watch") {   // percent reached: 25, 50, 75 or 100
        const pc = [25, 50, 75, 100].includes(+p.p) ? +p.p : 0;
        if (pc && pc > (w.p || 0)) { w.p = pc; w.play = w.play || now; await store.setJSON(id, row); }
        return res(200, { ok: true });
      }
      // watchtime: seconds actually playing (s), furthest point (to), video length (len)
      const n = x => Math.max(0, Math.min(36000, Math.round(+x || 0)));
      const s = n(p.s), to = n(p.to), len = n(p.len);
      if (s > (w.s || 0) || to > (w.to || 0)) { w.s = Math.max(s, w.s || 0); w.to = Math.max(to, w.to || 0); w.len = len || w.len || 0; w.play = w.play || now; await store.setJSON(id, row); }
      return res(200, { ok: true });
    }
    if (ev === "returned") {   // reopened their saved reading on a later visit: a buying signal for follow-up
      row.returns = { n: ((row.returns || {}).n || 0) + 1, last: now };
      await store.setJSON(id, row); return res(200, { ok: true });
    }
    if (ev === "seen") {   // furthest section, 1 to 12 (see SECTIONS in admin/index.html)
      const i = Math.max(0, Math.min(30, parseInt(p.i, 10) || 0));
      if (i && (!row.furthest || i > row.furthest.i)) { row.furthest = { i, at: now }; await store.setJSON(id, row); }
      return res(200, { ok: true });
    }
    row.events = row.events || {};
    if (!row.events[ev]) { row.events[ev] = now; await store.setJSON(id, row); }
    return res(200, { ok: true });
  } catch (e) { return res(502, { error: "Could not update" }); }
};
