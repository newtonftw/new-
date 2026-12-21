import { useState } from "react";
import "./TriggerModal.css";

const TRIGGERS = [
  {
    id: "schedule",
    title: "Schedule",
    desc: "Run on a recurring cron schedule",
    icon: "⏱",
  },
  {
    id: "webhook",
    title: "Webhook",
    desc: "Triggered by an incoming HTTP request",
    icon: "⑂",
  },
  {
    id: "manual",
    title: "Manual",
    desc: "Run on demand from the dashboard",
    icon: "▶",
  },
  {
    id: "app-event",
    title: "App Event",
    desc: "Trigger from an integration event",
    icon: "⚡",
  },
];

export default function TriggerModal({ onClose, onBack, onContinue }) {
  const [selected, setSelected] = useState("schedule");
  const [interval, setInterval] = useState("Every 15 minutes");

  return (
    <div className="tr-backdrop" role="dialog" aria-modal="true" aria-labelledby="tr-title" onClick={onClose}>
      <div className="tr-modal" onClick={(e) => e.stopPropagation()}>
        <div className="tr-head">
          <div>
            <h2 id="tr-title" className="tr-title">
              What starts this workflow?
            </h2>
            <p className="tr-subtitle">
              Choose the event that will trigger your workflow run.
            </p>
          </div>
          <button type="button" className="tr-close" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        <div className="tr-list">
          {TRIGGERS.map((t) => {
            const active = selected === t.id;
            return (
              <button
                key={t.id}
                type="button"
                className={`tr-option${active ? " tr-option--active" : ""}`}
                onClick={() => setSelected(t.id)}
              >
                <span className="tr-option__icon" aria-hidden="true">
                  {t.icon}
                </span>
                <span className="tr-option__meta">
                  <span className="tr-option__title">{t.title}</span>
                  <span className="tr-option__desc">{t.desc}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="tr-config">
          <span className="tr-config__label">Tags</span>
          <input
            type="text"
            className="tr-config__input"
            value={interval}
            onChange={(e) => setInterval(e.target.value)}
            aria-label="Schedule interval"
          />
          <div className="tr-next-run">
            <span aria-hidden="true">⏱</span>
            <span>Next run:</span>
            <strong>Today at 10:45 AM</strong>
          </div>
        </div>

        <div className="tr-footer">
          <button type="button" className="tr-back-btn" onClick={onBack}>
            Back
          </button>
          <button
            type="button"
            className="tr-continue-btn"
            onClick={() => onContinue({ trigger: selected, interval })}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}