// Browser-side helpers for /api/team/*.

export async function sendTeamInvites(invites) {
  const r = await fetch("/api/team/invite", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({ invites }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    throw new Error(data.error || "Could not send invites. Please try again.");
  }
  return data;
}

export async function getInviteLink() {
  try {
    const r = await fetch("/api/team/invite-link", { credentials: "same-origin" });
    if (r.ok) {
      const data = await r.json();
      if (data.inviteLink) return data.inviteLink;
    }
  } catch {
    /* fallback below for plain vite dev */
  }
  return `${window.location.origin}/?invite=workspace`;
}

export async function getTeamInvites() {
  try {
    const r = await fetch("/api/team/invites", { credentials: "same-origin" });
    if (!r.ok) return [];
    const data = await r.json();
    return Array.isArray(data.invites) ? data.invites : [];
  } catch {
    return [];
  }
}
