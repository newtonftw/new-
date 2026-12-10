// Browser-side helpers for the HubSpot OAuth functions in /api/tools/hubspot.

const TOOL_MESSAGES = {
  not_configured: (t) =>
    `${t} isn't set up yet. Add HUBSPOT_CLIENT_ID, HUBSPOT_CLIENT_SECRET and SESSION_SECRET in Vercel and redeploy.`,
  access_denied: (t) => `${t} connection was cancelled. Try again whenever you're ready.`,
  state_mismatch: (t) => `That ${t} authorization link expired. Please try again.`,
  failed: (t) => `Something went wrong connecting ${t}. Please try again.`,
};
const TOOL_LABELS = { hubspot: "HubSpot" };

export async function getHubSpotStatus() {
  try {
    const r = await fetch("/api/tools/hubspot/status", { credentials: "same-origin" });
    if (!r.ok) return { connected: false, account: null };
    const data = await r.json();
    return { connected: Boolean(data.connected), account: data.account || null };
  } catch {
    return { connected: false, account: null };
  }
}

export function connectHubSpot() {
  window.location.assign("/api/tools/hubspot/connect");
}

export async function disconnectHubSpot() {
  try {
    const r = await fetch("/api/tools/hubspot/disconnect", {
      method: "POST",
      credentials: "same-origin",
    });
    return r.ok;
  } catch {
    return false;
  }
}

export function readToolError(search = window.location.search) {
  const params = new URLSearchParams(search);
  const code = params.get("tool_error");
  if (!code) return null;
  const label = TOOL_LABELS[params.get("tool")] || "This tool";
  return (TOOL_MESSAGES[code] || TOOL_MESSAGES.failed)(label);
}

export function clearToolParams() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has("tool_error")) return;
  url.searchParams.delete("tool_error");
  url.searchParams.delete("tool");
  window.history.replaceState({}, "", url.pathname + url.search + url.hash);
}
