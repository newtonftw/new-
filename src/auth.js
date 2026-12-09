// Browser-side helpers for the Google / GitHub sign-up functions in /api/auth.

const MESSAGES = {
  not_configured: (p) => `${p} sign-in isn't set up yet. Add the OAuth keys in Vercel and redeploy.`,
  access_denied: (p) => `${p} sign-in was cancelled. Try again whenever you're ready.`,
  email_unverified: (p) => `Your ${p} email isn't verified. Verify it with ${p} and try again.`,
  no_email: (p) => `We couldn't get an email address from ${p}. Make sure your account has one.`,
  state_mismatch: () => "That sign-up link expired. Please try again.",
  failed: (p) => `Something went wrong signing in with ${p}. Please try again.`,
};
const LABELS = { google: "Google", github: "GitHub" };

export async function getSession() {
  try {
    const r = await fetch("/api/auth/me", { credentials: "same-origin" });
    if (!r.ok) return null;
    const data = await r.json();
    return data.user || null;
  } catch {
    return null; // no API (plain `vite` dev) means signed out
  }
}

export async function signOut() {
  try {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
  } catch {
    /* ignore */
  }
}

export function startOAuth(provider) {
  window.location.assign(`/api/auth/${provider}`);
}

// Pure: turns "?auth_error=...&provider=..." into a message (or null).
export function readAuthError(search = window.location.search) {
  const params = new URLSearchParams(search);
  const code = params.get("auth_error");
  if (!code) return null;
  const label = LABELS[params.get("provider")] || "your account";
  return (MESSAGES[code] || MESSAGES.failed)(label);
}

export function clearAuthParams() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has("auth_error")) return;
  url.searchParams.delete("auth_error");
  url.searchParams.delete("provider");
  window.history.replaceState({}, "", url.pathname + url.search + url.hash);
}
