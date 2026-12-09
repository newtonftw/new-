// GET /api/auth/callback/google or /api/auth/callback/github: the provider sends the visitor back here.
import {
  AuthError,
  STATE_COOKIE,
  addCookies,
  clearCookie,
  createSessionCookie,
  errorRedirect,
  exchangeCode,
  getProvider,
  isConfigured,
  parseCookies,
  redirect,
  redirectUriFor,
  safeEqual,
} from "../../_lib/auth.js";

export default async function handler(req, res) {
  const found = getProvider(req.query.provider);
  if (!found) {
    res.statusCode = 404;
    res.end("Unknown provider");
    return;
  }
  const { key, provider } = found;

  // The state cookie is single-use, so always clear it.
  const savedState = parseCookies(req)[STATE_COOKIE];
  addCookies(res, [clearCookie(req, STATE_COOKIE)]);

  if (!isConfigured(provider)) return errorRedirect(res, "not_configured", key);
  if (req.query.error) return errorRedirect(res, "access_denied", key);

  const code = Array.isArray(req.query.code) ? req.query.code[0] : req.query.code;
  const state = Array.isArray(req.query.state) ? req.query.state[0] : req.query.state;
  if (!code || !state || !savedState || !safeEqual(state, savedState)) {
    return errorRedirect(res, "state_mismatch", key);
  }

  try {
    const accessToken = await exchangeCode(provider, code, redirectUriFor(req, key));
    const profile = await provider.fetchProfile(accessToken);
    addCookies(res, [createSessionCookie(req, { ...profile, provider: key })]);
    redirect(res, "/");
  } catch (err) {
    if (!(err instanceof AuthError)) console.error(`[auth] ${key} sign-up failed:`, err.message);
    errorRedirect(res, err instanceof AuthError ? err.code : "failed", key);
  }
}
