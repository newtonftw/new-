// GET /api/tools/hubspot/status: returns { connected, account }.
import { json } from "../../_lib/auth.js";
import { readHubSpotSession } from "../../_lib/hubspot.js";

export default function handler(req, res) {
  const account = readHubSpotSession(req);
  json(res, 200, { connected: Boolean(account), account });
}
