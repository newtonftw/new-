// POST /api/team/invite: validates teammate invites, sends emails (if RESEND_API_KEY is set), and stores pending invites.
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

    return json(res, 200, {
      ok: true,
      emailed,
      inviteLink,
      sent: invites,
      invites: merged,
    });
  } catch (err) {
    console.error("[team/invite] failed:", err.message);
    return json(res, 502, { error: "Could not send invite emails. Please try again." });
  }
}
