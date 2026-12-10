// Shared helpers for the Salesforce OAuth 2.0 integration in /api/tools/salesforce/*.
import crypto from "node:crypto";
import {
  cookie,
  getOrigin,
  isSecure,
  parseCookies,
  redirect,
  signToken,
  verifyToken,
} from "./auth.js";

export const SALESFORCE_COOKIE = "flex_salesforce";
export const SALESFORCE_STATE_COOKIE = "flex_salesforce_state";
export const SALESFORCE_VERIFIER_COOKIE = "flex_salesforce_verifier";
const SALESFORCE_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const DEFAULT_LOGIN_URL = "https://login.salesforce.com";
const DEFAULT_SCOPES = "api refresh_token openid";

export function isSalesforceConfigured() {
  const secret = process.env.SESSION_SECRET;
  return Boolean(
    process.env.SALESFORCE_CLIENT_ID &&
      process.env.SALESFORCE_CLIENT_SECRET &&
      secret &&
      secret.length >= 32
  );
}

export function salesforceLoginUrl() {
  return (process.env.SALESFORCE_LOGIN_URL || DEFAULT_LOGIN_URL).replace(/\/+$/, "");
}

export function salesforceScopes() {
  return (process.env.SALESFORCE_SCOPES || DEFAULT_SCOPES).trim();
}

export function salesforceRedirectUri(req) {
  return `${getOrigin(req)}/api/tools/salesforce/callback`;
}

export function salesforceErrorRedirect(res, code) {
  const params = new URLSearchParams({ tool_error: code, tool: "salesforce" });
  redirect(res, `/?${params}#tools`);
}

export function createSalesforceCookie(req, account) {
  return cookie(SALESFORCE_COOKIE, signToken(account, SALESFORCE_TTL_SECONDS), {
    maxAge: SALESFORCE_TTL_SECONDS,
    secure: isSecure(req),
  });
}

export function readSalesforceSession(req) {
  const data = verifyToken(parseCookies(req)[SALESFORCE_COOKIE]);
  if (!data) return null;
  return {
    orgId: data.orgId || null,
    username: data.username || null,
    email: data.email || null,
    instanceUrl: data.instanceUrl || null,
  };
}

export function newPkce() {
  const verifier = crypto.randomBytes(32).toString("base64url");
  const challenge = crypto.createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}

export async function exchangeSalesforceCode(code, redirectUri, codeVerifier) {
  const params = {
    grant_type: "authorization_code",
    client_id: process.env.SALESFORCE_CLIENT_ID,
    client_secret: process.env.SALESFORCE_CLIENT_SECRET,
    redirect_uri: redirectUri,
    code,
  };
  if (codeVerifier) params.code_verifier = codeVerifier;
  const body = new URLSearchParams(params);
  const r = await fetch(`${salesforceLoginUrl()}/services/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.access_token) {
    throw new Error(`Salesforce token exchange failed: ${data.error_description || data.error || r.status}`);
  }
  return data;
}

export async function fetchSalesforceAccount(tokenData) {
  const identityUrl = tokenData.id || `${salesforceLoginUrl()}/services/oauth2/userinfo`;
  const r = await fetch(identityUrl, {
    headers: { Authorization: `Bearer ${tokenData.access_token}`, Accept: "application/json" },
  });
  if (!r.ok) {
    throw new Error(`Salesforce identity fetch failed: ${r.status}`);
  }
  const info = await r.json();
  return {
    orgId: info.organization_id || null,
    username: info.username || info.preferred_username || null,
    email: info.email || null,
    instanceUrl: tokenData.instance_url || null,
  };
}
