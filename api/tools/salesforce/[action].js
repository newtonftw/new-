// Consolidated Salesforce OAuth endpoints: /api/tools/salesforce/{connect,callback,status,disconnect}.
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
  SALESFORCE_COOKIE,
  SALESFORCE_STATE_COOKIE,
  SALESFORCE_VERIFIER_COOKIE,
  createSalesforceCookie,
  exchangeSalesforceCode,
  fetchSalesforceAccount,
  isSalesforceConfigured,
  newPkce,
  readSalesforceSession,
  salesforceErrorRedirect,
  salesforceLoginUrl,
  salesforceRedirectUri,
  salesforceScopes,
} from "../../_lib/salesforce.js";

export default async function handler(req, res) {
  const action = Array.isArray(req.query.action) ? req.query.action[0] : req.query.action;

  if (action === "status") {
    const account = readSalesforceSession(req);
    return json(res, 200, { connected: Boolean(account), account });
  }

  if (action === "disconnect") {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return json(res, 405, { error: "Use POST" });
    }
    addCookies(res, [clearCookie(req, SALESFORCE_COOKIE)]);
    return json(res, 200, { ok: true });
  }

  if (action === "connect") {
    const canonical = getOrigin(req);
    if (canonical !== requestOrigin(req)) {
      return redirect(res, `${canonical}/api/tools/salesforce/connect`);
    }
    if (!isSalesforceConfigured()) return salesforceErrorRedirect(res, "not_configured");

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
    return redirect(res, `${salesforceLoginUrl()}/services/oauth2/authorize?${params}`);
  }

  if (action === "callback") {
    const cookies = parseCookies(req);
    const savedState = cookies[SALESFORCE_STATE_COOKIE];
    const codeVerifier = cookies[SALESFORCE_VERIFIER_COOKIE];
    addCookies(res, [
      clearCookie(req, SALESFORCE_STATE_COOKIE),
      clearCookie(req, SALESFORCE_VERIFIER_COOKIE),
    ]);

    if (!isSalesforceConfigured()) return salesforceErrorRedirect(res, "not_configured");
    if (req.query.error) return salesforceErrorRedirect(res, "access_denied");

    const code = Array.isArray(req.query.code) ? req.query.code[0] : req.query.code;
    const state = Array.isArray(req.query.state) ? req.query.state[0] : req.query.state;
    if (!code || !state || !savedState || !safeEqual(state, savedState)) {
      return salesforceErrorRedirect(res, "state_mismatch");
    }

    try {
      const tokenData = await exchangeSalesforceCode(code, salesforceRedirectUri(req), codeVerifier);
      const account = await fetchSalesforceAccount(tokenData);
      addCookies(res, [createSalesforceCookie(req, account)]);
      return redirect(res, "/#tools");
    } catch (err) {
      console.error("[salesforce] connection failed:", err.message);
      return salesforceErrorRedirect(res, "failed");
    }
  }

  res.statusCode = 404;
  res.end("Not found");
}
