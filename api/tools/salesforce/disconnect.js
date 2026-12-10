// POST /api/tools/salesforce/disconnect: clears the Salesforce connection cookie.
import { addCookies, clearCookie, json } from "../../_lib/auth.js";
import { SALESFORCE_COOKIE } from "../../_lib/salesforce.js";

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Use POST" });
  }
  addCookies(res, [clearCookie(req, SALESFORCE_COOKIE)]);
  json(res, 200, { ok: true });
}
