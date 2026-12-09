// GET /api/auth/google or /api/auth/github: sends the visitor to the provider's consent screen.
import {
  STATE_COOKIE,
  STATE_SECONDS,
  addCookies,
  cookie,
  errorRedirect,
  getOrigin,
  getProvider,
  isConfigured,
  isSecure,
  newState,
  redirect,
  redirectUriFor,
  requestOrigin,
} from "../_lib/auth.js";

export default function handler(req, res) {
  const found = getProvider(req.query.provider);
  if (!found) {
    res.statusCode = 404;
    res.end("Unknown provider");
    return;
  }
  const { key, provider } = found;

  // The state cookie must live on the same host as the callback, so hop to the canonical domain first.
  const canonical = getOrigin(req);
  if (canonical !== requestOrigin(req)) return redirect(res, `${canonical}/api/auth/${key}`);

  if (!isConfigured(provider)) return errorRedirect(res, "not_configured", key);

  // The state value is remembered in a cookie and checked again on the way back (CSRF protection).
  const state = newState();
  addCookies(res, [cookie(STATE_COOKIE, state, { maxAge: STATE_SECONDS, secure: isSecure(req) })]);

  const params = new URLSearchParams({
    client_id: process.env[provider.clientIdEnv],
    redirect_uri: redirectUriFor(req, key),
    response_type: "code",
    scope: provider.scope,
    state,
    ...provider.extraParams,
  });
  redirect(res, `${provider.authorizeUrl}?${params}`);
}
