// POST /api/tools/hubspot/disconnect: clears the HubSpot connection cookie.
import { addCookies, clearCookie, json } from "../../_lib/auth.js";
import { HUBSPOT_COOKIE } from "../../_lib/hubspot.js";

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Use POST" });
  }
  addCookies(res, [clearCookie(req, HUBSPOT_COOKIE)]);
  json(res, 200, { ok: true });
}
