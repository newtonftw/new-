// Consolidated team invite endpoints: /api/team/{invite,invite-link,invites}.
import { addCookies, json, readSession } from "../_lib/auth.js";
import {
  createInviteLink,
  createTeamInvitesCookie,
  normalizeInvites,
  readJsonBody,
  readTeamInvites,
  sendInviteEmails,
} from "../_lib/team.js";

export default async function handler(req, res) {
  const action = Array.isArray(req.query.action) ? req.query.action[0] : req.query.action;

  if (action === "invite-link") {
    if (req.method !== "GET") {
      res.setHeader("Allow", "GET");
      return json(res, 405, { error: "Use GET" });
    }
    return json(res, 200, { inviteLink: createInviteLink(req) });
  }

  if (action === "invites") {
    if (req.method !== "GET") {
      res.setHeader("Allow", "GET");
      return json(res, 405, { error: "Use GET" });
    }
    return json(res, 200, { invites: readTeamInvites(req) });
  }

  if (action === "invite") {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return json(res, 405, { error: "Use POST" });
    }
    const body = await readJsonBody(req);
    if (!body) return json(res, 400, { error: "Invalid JSON body." });

    const { invites, error } = normalizeInvites(body.invites);
    if (error) return json(res, 400, { error });
    if (invites.length === 0) return json(res, 400, { error: "Enter at least one teammate email." });

    const session = readSession(req);
    const inviteLink = createInviteLink(req);

    try {
      const { emailed } = await sendInviteEmails({
        invites,
        inviterName: session?.name || session?.email,
        inviteLink,
      });

      const existing = readTeamInvites(req);
      const mergedMap = new Map(existing.map((item) => [item.email, item]));
      const now = new Date().toISOString();
      for (const item of invites) {
        mergedMap.set(item.email, { ...item, invitedAt: now });
      }
      const merged = [...mergedMap.values()];
      const cookieHeader = createTeamInvitesCookie(req, merged);
      if (cookieHeader) addCookies(res, [cookieHeader]);

      return json(res, 200, { ok: true, emailed, inviteLink, sent: invites, invites: merged });
    } catch (err) {
      console.error("[team/invite] failed:", err.message);
      return json(res, 502, { error: "Could not send invite emails. Please try again." });
    }
  }

  res.statusCode = 404;
  res.end("Not found");
}
