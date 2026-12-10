// GET /api/tools/salesforce/connect: redirects the visitor to Salesforce's OAuth consent screen.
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
  SALESFORCE_STATE_COOKIE,
  SALESFORCE_VERIFIER_COOKIE,
  isSalesforceConfigured,
  newPkce,
  salesforceErrorRedirect,
  salesforceLoginUrl,
  salesforceRedirectUri,
  salesforceScopes,
} from "../../_lib/salesforce.js";

export default function handler(req, res) {
  const canonical = getOrigin(req);
  if (canonical !== requestOrigin(req)) {
    return redirect(res, `${canonical}/api/tools/salesforce/connect`);
  }

  if (!isSalesforceConfigured()) {
    return salesforceErrorRedirect(res, "not_configured");
  }

  const state = newState();
  const { verifier, challenge } = newPkce();
  const secure = isSecure(req);
  addCookies(res, [
    cookie(SALESFORCE_STATE_COOKIE, state, { maxAge: STATE_SECONDS, secure }),
    cookie(SALESFORCE_VERIFIER_COOKIE, verifier, { maxAge: STATE_SECONDS, secure }),
  ]);

  const params = new URLSearchParams({
    response_type: "code",
    client_id: process.env.SALESFORCE_CLIENT_ID,
    redirect_uri: salesforceRedirectUri(req),
    scope: salesforceScopes(),
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  });

  redirect(res, `${salesforceLoginUrl()}/services/oauth2/authorize?${params}`);
}
