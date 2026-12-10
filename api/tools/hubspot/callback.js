// GET /api/tools/hubspot/callback: exchanges HubSpot's code and stores a signed HttpOnly cookie.
import { addCookies, clearCookie, parseCookies, redirect, safeEqual } from "../../_lib/auth.js";
import {
  HUBSPOT_STATE_COOKIE,
  createHubSpotCookie,
  exchangeHubSpotCode,
  fetchHubSpotAccount,
  hubspotErrorRedirect,
  hubspotRedirectUri,
  isHubSpotConfigured,
} from "../../_lib/hubspot.js";

export default async function handler(req, res) {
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
    redirect(res, "/#tools");
  } catch (err) {
    console.error("[hubspot] connection failed:", err.message);
    hubspotErrorRedirect(res, "failed");
  }
}
