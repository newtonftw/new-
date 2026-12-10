import { useState } from "react";
import "./Welcome.css";
import "./Tools.css";
import FlexLogo from "./FlexLogo.jsx";
import { asset } from "./assets.js";

// Wording is copied from the Figma frame "Onboarding - Tools screen" (21:762).
// `wide` logos get a fixed 54px icon box, the others size the box to the logo.
const TOOLS = [
  { id: "hubspot", name: "HubSpot", kind: "CRM", logo: "hubspot.png", w: 34, h: 34 },
  { id: "salesforce", name: "Salesforce", kind: "CRM", logo: "salesforce.png", w: 34, h: 24 },
  { id: "slack", name: "Slack", kind: "Communication", logo: "slack.png", w: 28, h: 28, box: 54 },
  { id: "gmail", name: "Gmail", kind: "CRM", logo: "gmail.png", w: 28, h: 28, box: 54 },
  { id: "notion", name: "Notion", kind: "Productivity", logo: "notion.png", w: 28, h: 28, box: 54 },
  { id: "stripe", name: "Stripe", kind: "Finance", logo: "stripe.png", w: 34, h: 34, round: 5 },
];

const TIPS = [
  {
    title: "Use an admin or owner account",
    text: "Make sure the account you connect has the right permissions - limited access may block key features",
  },
  {
    title: "Start with one workflow before scaling ",
    text: "Test your connection with a simple automation first to make sure data flows correctiy",
  },
  {
    title: "Review permissions carefully",
    text: "Only grant access to the data and actions your workflows actually need - you can expand later",
  },
];

export default function Tools({ connected, onContinue }) {
  const [on, setOn] = useState(() => new Set(connected));

  // There are no real integrations behind these buttons yet, so "Connect" only records the choice.
  const toggle = (id) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="page">
      <aside className="brand-panel welcome-left tool-left">
        <div className="w-content tool-content">
          <div className="w-logo">
            <FlexLogo />
          </div>

          <div className="tool-main">
            <div className="w-heading">
              <h1>Connect your tools</h1>
              <p>Connect the tools you already use. you can add more later</p>
            </div>

            <div className="tool-list">
              {TOOLS.map((t) => {
                const isOn = on.has(t.id);
                return (
                  <div key={t.id} className="tool-row">
                    <div className="tool-row__icon" style={t.box ? { width: t.box, justifyContent: "center" } : undefined}>
                      <img
                        src={asset(t.logo)}
                        alt=""
                        width={t.w}
                        height={t.h}
                        style={t.round ? { borderRadius: t.round } : undefined}
                      />
                    </div>
                    <div className="tool-row__text">
                      <span className="tool-row__name">{t.name}</span>
                      <span className="tool-row__kind">{t.kind}</span>
                    </div>
                    <button
                      type="button"
                      className={`tool-btn${isOn ? " tool-btn--on" : ""}`}
                      aria-pressed={isOn}
                      aria-label={`${isOn ? "Disconnect" : "Connect"} ${t.name}`}
                      onClick={() => toggle(t.id)}
                    >
                      {isOn ? "Connected" : "Connect"}
                    </button>
                  </div>
                );
              })}

              <button type="button" className="submit" onClick={() => onContinue([...on])}>
                {on.size > 0 ? "Continue" : "Skip for now"}
              </button>
            </div>
          </div>
        </div>

        <div className="w-steps">
          <div className="w-dots" aria-hidden="true">
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot-active" />
            <span className="w-dot" />
            <span className="w-dot" />
          </div>
          <p>Step 4 of 6</p>
        </div>
      </aside>

      <section className="welcome-right" aria-hidden="true">
        <div className="tips">
          <p className="tips__title">Tools Connecting Tips</p>
          <ul className="tips__list">
            {TIPS.map((t) => (
              <li key={t.title} className="tip">
                <span className="tip__bullet">
                  <span />
                </span>
                <div>
                  <p className="tip__title">{t.title}</p>
                  <p className="tip__text">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
