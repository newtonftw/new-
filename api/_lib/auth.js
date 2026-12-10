// Shared helpers for the Google / GitHub sign-up functions.
// Files in api/_lib start with an underscore, so Vercel does not expose them as endpoints.
import crypto from "node:crypto";

export const SESSION_COOKIE = "flex_session";
export const STATE_COOKIE = "flex_oauth_state";
const SESSION_SECONDS = 60 * 60 * 24 * 7; // 7 days
const STATE_SECONDS = 60 * 10; // 10 minutes to finish the provider screen

export class AuthError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

async function getJson(url, headers) {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${url} responded ${r.status}`);
  return r.json();
}

export const PROVIDERS = {
  google: {
    label: "Google",
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    scope: "openid email profile",
    extraParams: { prompt: "select_account" },
    clientIdEnv: "GOOGLE_CLIENT_ID",
    clientSecretEnv: "GOOGLE_CLIENT_SECRET",
    async fetchProfile(accessToken) {
      const p = await getJson("https://openidconnect.googleapis.com/v1/userinfo", {
        Authorization: `Bearer ${accessToken}`,
      });
      if (!p.email) throw new AuthError("no_email");
      if (p.email_verified === false) throw new AuthError("email_unverified");
      return { name: p.name || p.email.split("@")[0], email: p.email, picture: p.picture || null };
    },
  },
  github: {
    label: "GitHub",
    authorizeUrl: "https://github.com/login/oauth/authorize",
    tokenUrl: "https://github.com/login/oauth/access_token",
    scope: "read:user user:email",
    extraParams: {},
    clientIdEnv: "GITHUB_CLIENT_ID",
    clientSecretEnv: "GITHUB_CLIENT_SECRET",
    async fetchProfile(accessToken) {
      const headers = {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "flex-onboarding",
      };
      const p = await getJson("https://api.github.com/user", headers);
      let email = p.email;
      if (!email) {
        // The public profile email is often empty, so ask for the account's emails.
        const emails = await getJson("https://api.github.com/user/emails", headers);
        const best = emails.find((e) => e.primary && e.verified) || emails.find((e) => e.verified);
        email = best && best.email;
      }
      if (!email) throw new AuthError("no_email");
      return { name: p.name || p.login, email, picture: p.avatar_url || null };
    },
  },
};

export function getProvider(name) {
  const key = Array.isArray(name) ? name[0] : name;
  return Object.prototype.hasOwnProperty.call(PROVIDERS, key) ? { key, provider: PROVIDERS[key] } : null;
}

export function isConfigured(provider) {
  const secret = process.env.SESSION_SECRET;
  return Boolean(
    process.env[provider.clientIdEnv] &&
      process.env[provider.clientSecretEnv] &&
      secret &&
      secret.length >= 32
  );
}

/* ───────── URLs ───────── */

export function getOrigin(req) {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/+$/, "");
  // Preview deployments get a new URL every push, which can never match the registered redirect URI,
  // so always use the stable production domain that Vercel provides.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL && process.env.VERCEL_ENV !== "development") {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim();
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim();
  return `${proto}://${host}`;
}

export function requestOrigin(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim();
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim();
  return `${proto}://${host}`;
}

export const redirectUriFor = (req, key) => `${getOrigin(req)}/api/auth/callback/${key}`;

export function redirect(res, location) {
  res.statusCode = 302;
  res.setHeader("Location", location);
  res.setHeader("Cache-Control", "no-store");
  res.end();
}

export function errorRedirect(res, code, providerKey) {
  const params = new URLSearchParams({ auth_error: code });
  if (providerKey) params.set("provider", providerKey);
  redirect(res, `/?${params}`);
}

export function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

/* ───────── Cookies ───────── */

export function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || "").split(";")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

export function cookie(name, value, { maxAge, secure }) {
  const parts = [`${name}=${encodeURIComponent(value)}`, "Path=/", "HttpOnly", "SameSite=Lax", `Max-Age=${maxAge}`];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export const isSecure = (req) => getOrigin(req).startsWith("https://");

export function addCookies(res, cookies) {
  const existing = res.getHeader("Set-Cookie");
  const list = existing ? (Array.isArray(existing) ? existing : [existing]) : [];
  res.setHeader("Set-Cookie", [...list, ...cookies]);
}

/* ───────── Signed session ───────── */

const b64 = (buf) => Buffer.from(buf).toString("base64url");

function hmac(data) {
  return crypto.createHmac("sha256", process.env.SESSION_SECRET).update(data).digest("base64url");
}

function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

export function signToken(data, maxAgeSeconds = SESSION_SECONDS) {
  const payload = b64(JSON.stringify({ ...data, exp: Math.floor(Date.now() / 1000) + maxAgeSeconds }));
  return `${payload}.${hmac(payload)}`;
}

export function verifyToken(raw) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32 || !raw) return null;
  const [payload, sig] = String(raw).split(".");
  if (!payload || !sig || !safeEqual(sig, hmac(payload))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch {
    return null;
  }
}

export function createSessionCookie(req, user) {
  return cookie(SESSION_COOKIE, signToken(user, SESSION_SECONDS), {
    maxAge: SESSION_SECONDS,
    secure: isSecure(req),
  });
}

export function clearCookie(req, name) {
  return cookie(name, "", { maxAge: 0, secure: isSecure(req) });
}

export function readSession(req) {
  const data = verifyToken(parseCookies(req)[SESSION_COOKIE]);
  if (!data) return null;
  return { name: data.name, email: data.email, picture: data.picture || null, provider: data.provider };
}

export function newState() {
  return crypto.randomBytes(24).toString("base64url");
}

export { safeEqual, STATE_SECONDS };

/* ───────── OAuth code exchange ───────── */

export async function exchangeCode(provider, code, redirectUri) {
  const body = new URLSearchParams({
    client_id: process.env[provider.clientIdEnv],
    client_secret: process.env[provider.clientSecretEnv],
    code,
    redirect_uri: redirectUri,
    grant_type: "authorization_code",
  });
  const r = await fetch(provider.tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.access_token) {
    throw new Error(`Token exchange failed: ${data.error || r.status}`);
  }
  return data.access_token;
}
