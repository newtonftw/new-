import { useState } from "react";
import "./Welcome.css";
import "./Automation.css";
import FlexLogo from "./FlexLogo.jsx";
import { asset } from "./assets.js";

// Wording is copied from the Figma frame "Onboarding - Automation options" (19:510).
const AREAS = [
  { id: "sales", icon: "icon-tag.svg", title: "Sales Automation", text: "Lead generation, outreach, CRM sync" },
  { id: "marketing", icon: "icon-megaphone.svg", title: "Marketing Ops", text: "Campaigns, content, analytics" },
  { id: "support", icon: "icon-support.svg", title: "Customer Support", text: "Ticket routing, responses, escalations" },
  { id: "data", icon: "icon-chart.svg", title: "Data & Reporting", text: "Enrichment, sync, automated reports" },
  { id: "hr", icon: "icon-people.svg", title: "HR & Recruiting", text: "Candidate tracking, onboarding, comms" },
  { id: "finance", icon: "icon-card.svg", title: "Finance & Billing", text: "Invoices, payments, reconcilliation" },
];

// Positions are taken from the Figma frame, relative to the 515 x 832 artwork box.
// Connector SVGs are exported with a few px of stroke padding, so they sit slightly outside their layer box.
const LINES = [
  { src: "opt-line-top.svg", left: 221.25, top: 115.25, w: 89, h: 81 },
  { src: "opt-line-bottom.svg", left: 220.25, top: 616.25, w: 89, h: 81 },
  { src: "opt-link-v.svg", left: 200.5, top: 286.5, w: 31, h: 56 },
  { src: "opt-link-v.svg", left: 200.5, top: 463.5, w: 31, h: 56 },
  { src: "opt-link-v.svg", left: 294.5, top: 286.5, w: 31, h: 56 },
  { src: "opt-link-v.svg", left: 294.5, top: 463.5, w: 31, h: 56 },
  { src: "opt-link-h.svg", left: 344.5, top: 385.5, w: 56, h: 31 },
  { src: "opt-link-h.svg", left: 130.5, top: 385.5, w: 56, h: 31 },
];

const TILES = [
  { icon: "icon-megaphone.svg", size: 48, left: 198, top: 46 },
  { icon: "icon-support.svg", size: 38, left: 275, top: 46 },
  { icon: "icon-signal.svg", size: 28, left: 56, top: 366 },
  { icon: "icon-signal.svg", size: 28, left: 416, top: 366 },
  { icon: "icon-card.svg", size: 34, left: 197, top: 706.5 },
  { icon: "icon-people.svg", size: 32, left: 274, top: 706.5 },
];

const WEBHOOKS = [{ top: 205 }, { top: 535 }];

export default function Automation({ selected, onContinue }) {
  const [chosen, setChosen] = useState(() => new Set(selected));
  const [showError, setShowError] = useState(false);

  const toggle = (id) => {
    setChosen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setShowError(false);
  };

  const handleContinue = () => {
    if (chosen.size === 0) {
      setShowError(true);
      return;
    }
    onContinue(AREAS.filter((a) => chosen.has(a.id)).map((a) => a.id));
  };

  return (
    <div className="page">
      <aside className="brand-panel welcome-left">
        <div className="w-content opt-content">
          <div className="w-logo">
            <FlexLogo />
          </div>

          <div className="w-text">
            <div className="w-heading">
              <h1>What will you automate?</h1>
              <p className="opt-lead">Pick one or more areas - we”ll recommend the best templates and integrations</p>
            </div>

            <div className="opt-list" role="group" aria-label="Areas to automate">
              {AREAS.map((a) => {
                const on = chosen.has(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    className={`opt-card${on ? " opt-card--on" : ""}`}
                    onClick={() => toggle(a.id)}
                  >
                    <span className="opt-card__icon">
                      <img src={asset(a.icon)} alt="" width="22" height="22" />
                    </span>
                    <span className="opt-card__text">
                      <span className="opt-card__title">{a.title}</span>
                      <span className="opt-card__sub">{a.text}</span>
                    </span>
                    <span className="opt-card__check" aria-hidden="true">
                      <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
                        <path d="M2.5 6.3 5 8.8l4.5-5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                );
              })}

              {showError && (
                <p className="opt-error" role="alert">
                  Pick at least one area to continue.
                </p>
              )}

              <button type="button" className="submit" onClick={handleContinue}>
                Looks good
              </button>
            </div>
          </div>
        </div>

        <div className="w-steps">
          <div className="w-dots" aria-hidden="true">
            <span className="w-dot opt-dot-done" />
            <span className="w-dot opt-dot-done" />
            <span className="w-dot-active" />
            <span className="w-dot" />
            <span className="w-dot" />
            <span className="w-dot" />
          </div>
          <p>Step 3 of 6</p>
        </div>
      </aside>

      <section className="welcome-right" aria-hidden="true">
        <div className="opt-art">
          {LINES.map((l, i) => (
            <img
              key={i}
              className="w-line"
              src={asset(l.src)}
              alt=""
              style={{ left: l.left, top: l.top, width: l.w, height: l.h }}
            />
          ))}

          {WEBHOOKS.map((w) => (
            <div key={w.top} className="opt-hook" style={{ top: w.top }}>
              <img src={asset("icon-webhook.svg")} alt="" width="24" height="24" />
              <div>
                <p>Webhooks</p>
                <p>Webhooks ressponse</p>
              </div>
            </div>
          ))}

          <div className="opt-core">
            <div className="opt-core__icon">
              <img src={asset("stars.svg")} alt="" width="28" height="28" />
            </div>
            <p>Automation</p>
          </div>

          {TILES.map((t, i) => (
            <div key={i} className="opt-tile" style={{ left: t.left, top: t.top }}>
              <img src={asset(t.icon)} alt="" style={{ width: t.size, height: t.size }} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
