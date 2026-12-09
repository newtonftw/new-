// POST /api/auth/logout: clears the session cookie.
import { SESSION_COOKIE, addCookies, clearCookie, json } from "../_lib/auth.js";

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, 405, { error: "Use POST" });
  }
  addCookies(res, [clearCookie(req, SESSION_COOKIE)]);
  json(res, 200, { ok: true });
}
