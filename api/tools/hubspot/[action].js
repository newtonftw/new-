// Consolidated HubSpot OAuth endpoints: /api/tools/hubspot/{connect,callback,status,disconnect}.
import {
  STATE_SECONDS,
  addCookies,
  clearCookie,
  cookie,
  getOrigin,
  isSecure,
  json,
  newState,
  parseCookies,
  redirect,
  requestOrigin,
  safeEqual,
} from "../../_lib/auth.js";
import {
  HUBSPOT_COOKIE,
  HUBSPOT_STATE_COOKIE,
  createHubSpotCookie,
  exchangeHubSpotCode,
  fetchHubSpotAccount,
  hubspotErrorRedirect,
  hubspotRedirectUri,
  hubspotScopes,
  isHubSpotConfigured,
  readHubSpotSession,
} from "../../_lib/hubspot.js";

export default async function handler(req, res) {
  const action = Array.isArray(req.query.action) ? req.query.action[0] : req.query.action;

  if (action === "status") {
    const account = readHubSpotSession(req);
    return json(res, 200, { connected: Boolean(account), account });
  }

  if (action === "disconnect") {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return json(res, 405, { error: "Use POST" });
    }
    addCookies(res, [clearCookie(req, HUBSPOT_COOKIE)]);
    return json(res, 200, { ok: true });
  }

  if (action === "connect") {
    const canonical = getOrigin(req);
    if (canonical !== requestOrigin(req)) {
      return redirect(res, `${canonical}/api/tools/hubspot/connect`);
    }
    if (!isHubSpotConfigured()) return hubspotErrorRedirect(res, "not_configured");

    const state = newState();
    addCookies(res, [
      cookie(HUBSPOT_STATE_COOKIE, state, { maxAge: STATE_SECONDS, secure: isSecure(req) }),
    ]);
    const params = new URLSearchParams({
      client_id: process.env.HUBSPOT_CLIENT_ID,
      redirect_uri: hubspotRedirectUri(req),
      scope: hubspotScopes(),
      response_type: "code",
      state,
    });
    return redirect(res, `https://app.hubspot.com/oauth/authorize?${params}`);
  }

  if (action === "callback") {
    const savedState = parseCookies(req)[HUBSPOT_STATE_COOKIE];
    addCookies(res, [clearCookie(req, HUBSPOT_STATE_COOKIE)]);

    if (!isHubSpotConfigured()) return hubspotErrorRedirect(res, "not_configured");
    if (req.query.error) return hubspotErrorRedirect(res, "access_denied");

    const code = Array.isArray(req.query.code) ? req.query.code[0] : req.query.code;
    const state = Array.isArray(req.query.state) ? req.query.state[0] : req.query.state;
    if (!code || !state || !savedState || !safeEqual(state, savedState)) {
      return hubspotErrorRedirect(res, "state_mismatch");
    }

    try {
      const accessToken = await exchangeHubSpotCode(code, hubspotRedirectUri(req));
      const account = await fetchHubSpotAccount(accessToken);
      addCookies(res, [createHubSpotCookie(req, account)]);
      return redirect(res, "/#tools");
    } catch (err) {
      console.error("[hubspot] connection failed:", err.message);
      return hubspotErrorRedirect(res, "failed");
    }
  }

  res.statusCode = 404;
  res.end("Not found");
}
