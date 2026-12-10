// Shared helpers for the HubSpot OAuth 2.0 integration in /api/tools/hubspot/*.
import {
  cookie,
  getOrigin,
  isSecure,
  parseCookies,
  redirect,
  signToken,
  verifyToken,
} from "./auth.js";

export const HUBSPOT_COOKIE = "flex_hubspot";
export const HUBSPOT_STATE_COOKIE = "flex_hubspot_state";
const HUBSPOT_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const DEFAULT_SCOPES = "oauth crm.objects.contacts.read";

export function isHubSpotConfigured() {
  const secret = process.env.SESSION_SECRET;
  return Boolean(
    process.env.HUBSPOT_CLIENT_ID &&
      process.env.HUBSPOT_CLIENT_SECRET &&
      secret &&
      secret.length >= 32
  );
}

export function hubspotScopes() {
  return (process.env.HUBSPOT_SCOPES || DEFAULT_SCOPES).trim();
}

export function hubspotRedirectUri(req) {
  return `${getOrigin(req)}/api/tools/hubspot/callback`;
}

export function hubspotErrorRedirect(res, code) {
  const params = new URLSearchParams({ tool_error: code, tool: "hubspot" });
  redirect(res, `/?${params}#tools`);
}

export function createHubSpotCookie(req, account) {
  return cookie(HUBSPOT_COOKIE, signToken(account, HUBSPOT_TTL_SECONDS), {
    maxAge: HUBSPOT_TTL_SECONDS,
    secure: isSecure(req),
  });
}

export function readHubSpotSession(req) {
  const data = verifyToken(parseCookies(req)[HUBSPOT_COOKIE]);
  if (!data) return null;
  return {
    hubId: data.hubId || null,
    hubDomain: data.hubDomain || null,
    user: data.user || null,
  };
}

export async function exchangeHubSpotCode(code, redirectUri) {
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    client_id: process.env.HUBSPOT_CLIENT_ID,
    client_secret: process.env.HUBSPOT_CLIENT_SECRET,
    redirect_uri: redirectUri,
    code,
  });
  const r = await fetch("https://api.hubapi.com/oauth/v1/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.access_token) {
    throw new Error(`HubSpot token exchange failed: ${data.error || r.status}`);
  }
  return data.access_token;
}

export async function fetchHubSpotAccount(accessToken) {
  const r = await fetch(`https://api.hubapi.com/oauth/v1/access-tokens/${encodeURIComponent(accessToken)}`, {
    headers: { Accept: "application/json" },
  });
  if (!r.ok) {
    throw new Error(`HubSpot token info failed: ${r.status}`);
  }
  const info = await r.json();
  return {
    hubId: info.hub_id || null,
    hubDomain: info.hub_domain || null,
    user: info.user || null,
  };
}
