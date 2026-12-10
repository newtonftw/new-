// GET /api/team/invites: returns pending team invites from the signed cookie.
import { json } from "../_lib/auth.js";
import { readTeamInvites } from "../_lib/team.js";

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return json(res, 405, { error: "Use GET" });
  }
  json(res, 200, { invites: readTeamInvites(req) });
}
