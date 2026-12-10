// GET /api/tools/hubspot/connect: redirects the visitor to HubSpot's OAuth consent screen.
import {
  STATE_SECONDS,
  addCookies,
  cookie,
  getOrigin,
  isSecure,
  newState,
  redirect,
  requestOrigin,
} from "../../_lib/auth.js";
import {
  HUBSPOT_STATE_COOKIE,
  hubspotErrorRedirect,
  hubspotRedirectUri,
  hubspotScopes,
  isHubSpotConfigured,
} from "../../_lib/hubspot.js";

export default function handler(req, res) {
  const canonical = getOrigin(req);
  if (canonical !== requestOrigin(req)) {
    return redirect(res, `${canonical}/api/tools/hubspot/connect`);
  }

  if (!isHubSpotConfigured()) {
    return hubspotErrorRedirect(res, "not_configured");
  }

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

  redirect(res, `https://app.hubspot.com/oauth/authorize?${params}`);
}
