// GET /api/tools/salesforce/callback: exchanges Salesforce's code and stores a signed HttpOnly cookie.
import { addCookies, clearCookie, parseCookies, redirect, safeEqual } from "../../_lib/auth.js";
import {
  SALESFORCE_STATE_COOKIE,
  createSalesforceCookie,
  exchangeSalesforceCode,
  fetchSalesforceAccount,
  isSalesforceConfigured,
  salesforceErrorRedirect,
  salesforceRedirectUri,
} from "../../_lib/salesforce.js";

export default async function handler(req, res) {
  const savedState = parseCookies(req)[SALESFORCE_STATE_COOKIE];
  addCookies(res, [clearCookie(req, SALESFORCE_STATE_COOKIE)]);

  if (!isSalesforceConfigured()) return salesforceErrorRedirect(res, "not_configured");
  if (req.query.error) return salesforceErrorRedirect(res, "access_denied");

  const code = Array.isArray(req.query.code) ? req.query.code[0] : req.query.code;
  const state = Array.isArray(req.query.state) ? req.query.state[0] : req.query.state;
  if (!code || !state || !savedState || !safeEqual(state, savedState)) {
    return salesforceErrorRedirect(res, "state_mismatch");
  }

  try {
    const tokenData = await exchangeSalesforceCode(code, salesforceRedirectUri(req));
    const account = await fetchSalesforceAccount(tokenData);
    addCookies(res, [createSalesforceCookie(req, account)]);
    redirect(res, "/#tools");
  } catch (err) {
    console.error("[salesforce] connection failed:", err.message);
    salesforceErrorRedirect(res, "failed");
  }
}
