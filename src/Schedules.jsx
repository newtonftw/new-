import { useState } from "react";
import "./Schedules.css";
import { asset } from "./assets.js";

const dashIcon = (name) => asset(`dash/${name}`);

const DAYS = [
  { key: "sun", label: "Sun", date: "8", muted: true },
  { key: "mon", label: "Mon", date: "9" },
  { key: "tue", label: "Tue", date: "11" },
  { key: "wed", label: "Wed", date: "12" },
  { key: "thu", label: "Thurs", date: "13" },
  { key: "fri", label: "Fri", date: "14" },
  { key: "sat", label: "Sat", date: "15" },
];

const HOURS = [
  "7:00 AM",
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 AM",
  "1:00 PM",
  "2:00 PM",
];

// rowIndex: 0 = 7:00 AM ... 7 = 2:00 PM, spanRows: 1 = 1 hour
const EVENTS = [
  { id: "e1", day: "fri", row: 0, span: 1, title: "Lead Gen", time: "7:00 - 8:00 AM", tone: "blue" },
  { id: "e2", day: "mon", row: 1, span: 1, title: "Invoice", time: "8:00 - 9:15 AM", tone: "cyan" },
  { id: "e3", day: "tue", row: 3, span: 2, title: "Lead Gen", time: "10:00 - 12:00 AM", tone: "blue" },
  { id: "e4", day: "sat", row: 3, span: 0.65, title: "Enrichment", time: "10:00 - 10:30 AM", tone: "orange" },
  { id: "e5", day: "wed", row: 4, span: 1, title: "Enrichment", time: "11:00 - 12:00 AM", tone: "orange" },
  { id: "e6", day: "fri", row: 5, span: 1, title: "CRM Sync", time: "12:00 - 1:00 PM", tone: "purple" },
  { id: "e7", day: "mon", row: 7, span: 1, title: "CRM Sync", time: "2:00 - 3:00 PM", tone: "purple" },
  { id: "e8", day: "wed", row: 7, span: 1, title: "Enrichment", time: "2:00 - 3:00 PM", tone: "green" },
];

const ACTIVE_SCHEDULES = [
  { id: 1, name: "Lead Generation Workflow", freq: "Every 15min", next: "Next: Nov 14,2026 10:00AM", status: "Active", dot: "#328efb" },
  { id: 2, name: "CRM Sync", freq: "Hourly", next: "Next: Nov 14,2026 2:00PM", status: "Active", dot: "#7f6eff" },
  { id: 3, name: "Email Outreach Agent", freq: "Daily 9:00AM", next: "Next: Nov 16,2026 10:00AM", status: "Active", dot: "#4db885" },
  { id: 4, name: "Data Enrichment Flow", freq: "Every 6 hours", next: "Next: Nov 12,2026 11:00AM", status: "Active", dot: "#ff8b3d" },
  { id: 5, name: "Invoice Generator", freq: "Weekly Mon 8AM", next: "Next: Nov 25,2026 10:00AM", status: "Paused", dot: "#36bfd4" },
  { id: 6, name: "Slack Notification Sender", freq: "Daily 5:00PM", next: "Next: Nov 15,2026 10:00AM", status: "Active", dot: "#328efb" },
  { id: 7, name: "Inventory Restock Alert", freq: "Daily 7:00AM", next: "Next: Nov 16,2026 7:00AM", status: "Active", dot: "#7f6eff" },
  { id: 8, name: "Weekly Performance Report", freq: "Weekly Fri 4PM", next: "Next: Nov 14,2026 4:00AM", status: "Active", dot: "#4db885" },
  { id: 9, name: "Social Media Scheduler", freq: "Every 2 hours", next: "Next: Nov 9,2026 7:00AM", status: "Active", dot: "#328efb" },
  { id: 10, name: "Backup Data Sync", freq: "Daily 1:00 AM", next: "Next: Nov 14,2026 12:00PM", status: "Active", dot: "#f5b83d" },
  { id: 11, name: "Monthly Data Report", freq: "Every Month", next: "Next: Dec 1,2026 10:00AM", status: "Active", dot: "#e32b35" },
];

export default function Schedules({ globalSearch }) {
  const [viewMode, setViewMode] = useState("Weekly view");
  const q = (globalSearch || "").trim().toLowerCase();

  const filteredSchedules = ACTIVE_SCHEDULES.filter((item) => {
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.freq.toLowerCase().includes(q) ||
      item.status.toLowerCase().includes(q)
    );
  });

  return (
    <main className="sc-content">
      <section className="sc-calendar-card" aria-label="Schedule calendar">
        <div className="sc-cal-head">
          <h1 className="sc-month">Nov 2026</h1>
          <div className="sc-cal-controls">
            <button
              type="button"
              className="sc-view-select"
              onClick={() => setViewMode((v) => (v === "Weekly view" ? "Daily view" : "Weekly view"))}
            >
              <span>{viewMode}</span>
              <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
            </button>
            <div className="sc-nav-btns">
              <button type="button" className="sc-nav-btn" aria-label="Previous week">
                <img src={dashIcon("arrow-back.svg")} alt="" width="14" height="14" />
              </button>
              <button type="button" className="sc-nav-btn" aria-label="Next week">
                <img className="sc-nav-btn__next" src={dashIcon("arrow-back.svg")} alt="" width="14" height="14" />
              </button>
            </div>
          </div>
        </div>

        <div className="sc-grid-wrap">
          <div className="sc-days-row">
            <div className="sc-time-gutter" />
            {DAYS.map((d) => (
              <div key={d.key} className="sc-day-head">
                <span className="sc-day-label">{d.label}</span>
                <span className="sc-day-num">{d.date}</span>
              </div>
            ))}
          </div>

          <div className="sc-body">
            <div className="sc-times-col" aria-hidden="true">
              {HOURS.map((hr) => (
                <div key={hr} className="sc-time-cell">
                  <span>{hr}</span>
                </div>
              ))}
            </div>

            <div className="sc-columns">
              {DAYS.map((d) => {
                const dayEvents = EVENTS.filter((e) => e.day === d.key);
                return (
                  <div
                    key={d.key}
                    className={`sc-day-col${d.muted ? " sc-day-col--muted" : ""}`}
                  >
                    {HOURS.map((hr) => (
                      <div key={hr} className="sc-hour-slot" />
                    ))}
                    {dayEvents.map((ev) => (
                      <div
                        key={ev.id}
                        className={`sc-event sc-event--${ev.tone}`}
                        style={{
                          top: `${ev.row * 78}px`,
                          height: `${ev.span * 78 - 2}px`,
                        }}
                      >
                        <span className="sc-event__title">{ev.title}</span>
                        <span className="sc-event__time">{ev.time}</span>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <aside className="sc-side-card" aria-label="Active Schedules">
        <div className="sc-side-head">
          <h2>Active Schedules</h2>
          <button type="button" className="sc-add-btn">
            <img src={dashIcon("plus-white.svg")} alt="" width="11" height="11" />
            <span>Add</span>
          </button>
        </div>

        <ul className="sc-list">
          {filteredSchedules.map((item) => (
            <li key={item.id} className="sc-item">
              <div className="sc-item__top">
                <div className="sc-item__name-wrap">
                  <span className="sc-item__dot" style={{ background: item.dot }} />
                  <span className="sc-item__name">{item.name}</span>
                </div>
                <span className={`sc-badge sc-badge--${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </div>
              <p className="sc-item__meta">{item.freq}</p>
              <p className="sc-item__meta">{item.next}</p>
            </li>
          ))}
        </ul>

        <button type="button" className="sc-load-more">
          Load more
        </button>
      </aside>
    </main>
  );
}