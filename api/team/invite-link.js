// GET /api/team/invite-link: returns a signed workspace invite URL.
import { json } from "../_lib/auth.js";
import { createInviteLink } from "../_lib/team.js";

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return json(res, 405, { error: "Use GET" });
  }
  json(res, 200, { inviteLink: createInviteLink(req) });
}
