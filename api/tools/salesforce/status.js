// GET /api/tools/salesforce/status: returns { connected, account }.
import { json } from "../../_lib/auth.js";
import { readSalesforceSession } from "../../_lib/salesforce.js";

export default function handler(req, res) {
  const account = readSalesforceSession(req);
  json(res, 200, { connected: Boolean(account), account });
}
