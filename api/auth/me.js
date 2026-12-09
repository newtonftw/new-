// GET /api/auth/me: returns the signed-in user, or { user: null }.
import { json, readSession } from "../_lib/auth.js";

export default function handler(req, res) {
  json(res, 200, { user: readSession(req) });
}
