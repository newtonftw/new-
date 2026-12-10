import { useState } from "react";
import "./Welcome.css";
import "./Tools.css";
import "./TeamInvite.css";
import FlexLogo from "./FlexLogo.jsx";
import { asset } from "./assets.js";
import { getInviteLink, sendTeamInvites } from "./team.js";

const ROLES = ["Editor", "Admin", "Viewer"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const WHY_INVITE = [
  {
    title: "Shared workflow templates",
    text: "Save time by sharing reusable automation templates across your team-no need to rebuild the same logic twice.",
  },
  {
    title: "Real-time collaboration",
    text: "work together on automations in real time-edit, comment, and iterate without version conflicts or handoffs",
  },
  {
    title: "Unified team insights",
    text: "Get a single view of performance across all workflows-track adoption, bottlenecks, and impact in one place.",
  },
];

function MailIcon() {
  return (
    <svg className="invite-mail" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.75" y="3" width="12.5" height="10" rx="1.75" stroke="#A1A1A1" strokeWidth="1.3" />
      <path d="M2.5 4.25L8 8.5L13.5 4.25" stroke="#A1A1A1" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3.25V12.75M3.25 8H12.75" stroke="#A1A1A1" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const initialRows = (saved) => {
  const base = Array.isArray(saved) && saved.length > 0
    ? saved.map((item) => ({ email: item.email || "", role: item.role || "Editor" }))
    : [];
  while (base.length < 3) base.push({ email: "", role: "Editor" });
  return base;
};

export default function TeamInvite({ initialInvites, onContinue }) {
  const [rows, setRows] = useState(() => initialRows(initialInvites));
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sentMessage, setSentMessage] = useState(null);

  const filled = rows.filter((r) => r.email.trim() !== "");

  const updateRow = (index, patch) => {
    setError(null);
    setSentMessage(null);
    setRows((prev) => prev.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  };

  const addRow = () => {
    setRows((prev) => [...prev, { email: "", role: "Editor" }]);
  };

  const handleCopyLink = async () => {
    const link = await getInviteLink();
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      /* ignore clipboard permission fallback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (filled.length === 0) {
      onContinue?.([]);
      return;
    }

    const invalid = filled.find((r) => !EMAIL_RE.test(r.email.trim()));
    if (invalid) {
      setError(`Please enter a valid email address (${invalid.email.trim()}).`);
      return;
    }

    setSending(true);
    setError(null);
    try {
      const result = await sendTeamInvites(filled);
      const count = result.sent?.length || filled.length;
      setSentMessage(
        result.emailed
          ? `Sent ${count} invite email${count > 1 ? "s" : ""}.`
          : `Saved ${count} invite${count > 1 ? "s" : ""} — step 6 is next.`
      );
      onContinue?.(result.invites || filled);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="page">
      <aside className="brand-panel welcome-left invite-left">
        <div className="w-content invite-content">
          <div className="w-logo">
            <FlexLogo />
          </div>

          <div className="invite-main">
            <div className="w-heading">
              <h1>Invite your team</h1>
              <p>Collaborate with teammates. They’ll get an email invite to join your workspace.</p>
            </div>

            <form className="invite-form" onSubmit={handleSubmit} noValidate>
              {error && (
                <p className="tool-error" role="alert">
                  {error}
                </p>
              )}

              <div className="invite-rows">
                {rows.map((row, i) => (
                  <div key={i} className="invite-row">
                    <div className="invite-input">
                      <MailIcon />
                      <input
                        type="email"
                        aria-label={`Teammate ${i + 1} email`}
                        placeholder={`teammate${i + 1}@company.com`}
                        value={row.email}
                        onChange={(e) => updateRow(i, { email: e.target.value })}
                      />
                    </div>
                    <select
                      className="invite-role"
                      aria-label={`Teammate ${i + 1} role`}
                      value={row.role}
                      onChange={(e) => updateRow(i, { role: e.target.value })}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <button type="button" className="invite-add" onClick={addRow}>
                <PlusIcon />
                <span>Add another</span>
              </button>

              <div className="invite-share">
                <div className="invite-share__icon">
                  <img src={asset("brain.svg")} alt="" width="20" height="20" />
                </div>
                <div className="invite-share__body">
                  <p className="invite-share__title">Share the link instead</p>
                  <p className="invite-share__sub">Copy your invite link and share it with your team</p>
                  <button type="button" className="invite-copy" onClick={handleCopyLink}>
                    <img src={asset("external-link.svg")} alt="" width="20" height="20" />
                    <span>{copied ? "Copied!" : "Copy invite link"}</span>
                  </button>
                </div>
              </div>

              <div className="invite-submit-wrap">
                <button type="submit" className="submit" disabled={sending}>
                  {sending ? "Sending…" : filled.length > 0 ? "Send invites" : "Skip for now"}
                </button>
                {sentMessage && (
                  <p className="invite-sent" role="status">
                    {sentMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="w-steps">
          <div className="w-dots" aria-hidden="true">
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot-active" />
            <span className="w-dot" />
          </div>
          <p>Step 5 of 6</p>
        </div>
      </aside>

      <section className="welcome-right" aria-hidden="true">
        <div className="tips">
          <p className="tips__title">Why Invite Your team?</p>
          <ul className="tips__list">
            {WHY_INVITE.map((item) => (
              <li key={item.title} className="tip">
                <span className="tip__bullet">
                  <span />
                </span>
                <div>
                  <p className="tip__title">{item.title}</p>
                  <p className="tip__text">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
