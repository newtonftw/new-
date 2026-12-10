// GET /api/tools/salesforce/callback: exchanges Salesforce's code and stores a signed HttpOnly cookie.
import { addCookies, clearCookie, parseCookies, redirect, safeEqual } from "../../_lib/auth.js";
import {
  SALESFORCE_STATE_COOKIE,
  SALESFORCE_VERIFIER_COOKIE,
  createSalesforceCookie,
  exchangeSalesforceCode,
  fetchSalesforceAccount,
  isSalesforceConfigured,
  salesforceErrorRedirect,
  salesforceRedirectUri,
} from "../../_lib/salesforce.js";

export default async function handler(req, res) {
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
    redirect(res, "/#tools");
  } catch (err) {
    console.error("[salesforce] connection failed:", err.message);
    salesforceErrorRedirect(res, "failed");
  }
}
