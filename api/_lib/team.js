// Shared helpers for team invitations in /api/team/*.
import crypto from "node:crypto";
import {
  cookie,
  getOrigin,
  isSecure,
  parseCookies,
  readSession,
  signToken,
  verifyToken,
} from "./auth.js";

export const TEAM_INVITES_COOKIE = "flex_team_invites";
const INVITE_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const VALID_ROLES = new Set(["Editor", "Admin", "Viewer"]);

export async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function normalizeInvites(list) {
  if (!Array.isArray(list)) return { error: "Invites must be a list." };
  const cleaned = [];
  const seen = new Set();
  for (const item of list) {
    const email = String(item?.email || "").trim().toLowerCase();
    if (!email) continue;
    if (!EMAIL_RE.test(email)) {
      return { error: `Invalid email address: ${email}` };
    }
    if (seen.has(email)) continue;
    seen.add(email);
    const role = VALID_ROLES.has(item?.role) ? item.role : "Editor";
    cleaned.push({ email, role });
  }
  return { invites: cleaned };
}

export function createInviteLink(req, role = "Editor") {
  const origin = getOrigin(req);
  const session = readSession(req);
  const payload = {
    type: "workspace_invite",
    role: VALID_ROLES.has(role) ? role : "Editor",
    inviter: session?.email || null,
  };
  const token =
    process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32
      ? signToken(payload, INVITE_TTL_SECONDS)
      : crypto.randomBytes(16).toString("base64url");
  return `${origin}/?invite=${encodeURIComponent(token)}`;
}

export function readTeamInvites(req) {
  const data = verifyToken(parseCookies(req)[TEAM_INVITES_COOKIE]);
  return Array.isArray(data?.invites) ? data.invites : [];
}

export function createTeamInvitesCookie(req, invites) {
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) return null;
  return cookie(TEAM_INVITES_COOKIE, signToken({ invites }, INVITE_TTL_SECONDS), {
    maxAge: INVITE_TTL_SECONDS,
    secure: isSecure(req),
  });
}

export async function sendInviteEmails({ invites, inviterName, inviteLink }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { emailed: false };

  const from = process.env.RESEND_FROM || "Flex <onboarding@resend.dev>";
  const sender = inviterName || "Your teammate";

  await Promise.all(
    invites.map(async ({ email, role }) => {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [email],
          subject: `${sender} invited you to join Flex`,
          html: `<p>${sender} invited you to collaborate on Flex as <strong>${role}</strong>.</p><p><a href="${inviteLink}">Accept your workspace invite</a></p>`,
        }),
      });
      if (!r.ok) {
        const err = await r.text().catch(() => "");
        throw new Error(`Email provider responded ${r.status}: ${err}`);
      }
    })
  );

  return { emailed: true };
}
