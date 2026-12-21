import { useState } from "react";
import "./Executions.css";
import { asset } from "./assets.js";

const dashIcon = (name) => asset(`dash/${name}`);

const EXECUTION_ROWS = [
  {
    id: 1,
    workflow: "Lead Generation Workflow",
    status: "Success",
    tone: "success",
    triggerType: "Schedule",
    triggerDetail: "Every 15 min",
    startedAt: "Nov 18,2026 10:24 AM",
    duration: "2.1s",
    tokens: "512",
    cost: "$0.04",
  },
  {
    id: 2,
    workflow: "Email Outreach Agent",
    status: "Failed",
    tone: "failed",
    triggerType: "Manual",
    triggerDetail: "hello@dscode.studio",
    startedAt: "Nov 18,2026 10:18 AM",
    duration: "8.3s",
    tokens: "200",
    cost: "$0.11",
  },
  {
    id: 3,
    workflow: "CRM Sync",
    status: "Success",
    tone: "success",
    triggerType: "Schedule",
    triggerDetail: "Hourly",
    startedAt: "Nov 18,2026 10:15 AM",
    duration: "1.4s",
    tokens: "256",
    cost: "$0.02",
  },
  {
    id: 4,
    workflow: "Slack Notification Sender",
    status: "Success",
    tone: "success",
    triggerType: "Workflow",
    triggerDetail: "Lead Generation Workflow",
    startedAt: "Nov 18,2026 9:44 AM",
    duration: "0.8s",
    tokens: "128",
    cost: "$0.01",
  },
  {
    id: 5,
    workflow: "Invoice Generator",
    status: "Success",
    tone: "success",
    triggerType: "Webhook",
    triggerDetail: "Stripe event",
    startedAt: "Nov 20,2026 10:14 PM",
    duration: "4.2s",
    tokens: "120",
    cost: "$0.03",
  },
  {
    id: 6,
    workflow: "Support Ticket Classifier",
    status: "Success",
    tone: "success",
    triggerType: "Schedule",
    triggerDetail: "Every 15 min",
    startedAt: "Nov 20,2026 10:07 PM",
    duration: "1.9s",
    tokens: "480",
    cost: "$0.05",
  },
  {
    id: 7,
    workflow: "Lead Generation Workflow",
    status: "Success",
    tone: "success",
    triggerType: "Schedule",
    triggerDetail: "Every 15 min",
    startedAt: "Nov 20,2026 9:47 PM",
    duration: "2.3s",
    tokens: "510",
    cost: "$0.04",
  },
  {
    id: 8,
    workflow: "Email Outreach Agent",
    status: "Pending",
    tone: "pending",
    triggerType: "Schedule",
    triggerDetail: "Daily 9AM",
    startedAt: "Nov 20,2026 9:39 PM",
    duration: "-",
    tokens: "-",
    cost: "-",
  },
  {
    id: 9,
    workflow: "Data Enrichment Flow",
    status: "Success",
    tone: "success",
    triggerType: "Webhook",
    triggerDetail: "Stripe event",
    startedAt: "Nov 20,2026 9:27 PM",
    duration: "5.1s",
    tokens: "760",
    cost: "$0.07",
  },
  {
    id: 10,
    workflow: "CRM Sync",
    status: "Failed",
    tone: "failed",
    triggerType: "Schedule",
    triggerDetail: "Hourly",
    startedAt: "Nov 20,2026 9:12 PM",
    duration: "2.8s",
    tokens: "1,840",
    cost: "$0.18",
  },
  {
    id: 11,
    workflow: "Email Outreach Agent",
    status: "Pending",
    tone: "pending",
    triggerType: "Schedule",
    triggerDetail: "Daily 9AM",
    startedAt: "Nov 20,2026 9:11 PM",
    duration: "-",
    tokens: "-",
    cost: "-",
  },
  {
    id: 12,
    workflow: "Invoice Generator",
    status: "Success",
    tone: "success",
    triggerType: "Webhook",
    triggerDetail: "Stripe event",
    startedAt: "Nov 20,2026 8:47 PM",
    duration: "3.9s",
    tokens: "310",
    cost: "$0.03",
  },
  {
    id: 13,
    workflow: "Email Outreach Agent",
    status: "Pending",
    tone: "pending",
    triggerType: "Schedule",
    triggerDetail: "Daily 9AM",
    startedAt: "Nov 20,2026 9:09 PM",
    duration: "-",
    tokens: "-",
    cost: "-",
  },
  {
    id: 14,
    workflow: "Support Ticket Classifier",
    status: "Success",
    tone: "success",
    triggerType: "Manual",
    triggerDetail: "hello@dscode.studio",
    startedAt: "Nov 20,2026 8:27 PM",
    duration: "2.5s",
    tokens: "470",
    cost: "$0.05",
  },
  {
    id: 15,
    workflow: "Lead Generation Workflow",
    status: "Success",
    tone: "success",
    triggerType: "Schedule",
    triggerDetail: "Every 15 min",
    startedAt: "Nov 20,2026 8:12 PM",
    duration: "1.4s",
    tokens: "256",
    cost: "$0.02",
  },
];

const STATUS_TABS = [
  { id: "all", label: "All (27)" },
  { id: "success", label: "Success (9)" },
  { id: "running", label: "Running (1)" },
  { id: "failed", label: "Failed (3)" },
  { id: "pending", label: "Pending (2)" },
];

export default function Executions({ globalSearch }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [localSearch, setLocalSearch] = useState("");
  const [viewMode, setViewMode] = useState("list");

  const query = (localSearch || globalSearch || "").trim().toLowerCase();

  const filtered = EXECUTION_ROWS.filter((row) => {
    if (statusFilter !== "all" && row.tone !== statusFilter) return false;
    if (!query) return true;
    return (
      row.workflow.toLowerCase().includes(query) ||
      row.status.toLowerCase().includes(query) ||
      row.triggerType.toLowerCase().includes(query) ||
      row.triggerDetail.toLowerCase().includes(query)
    );
  });

  return (
    <div className="ex-shell">
      <main className="ex-content">
        <div className="ex-toolbar">
          <div className="ex-tabs" role="tablist" aria-label="Execution status">
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ex-tab${active ? " ex-tab--active" : ""}`}
                  onClick={() => setStatusFilter(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="ex-toolbar__right">
            <label className="ex-search">
              <img src={dashIcon("search.svg")} alt="" width="16" height="16" />
              <input
                type="search"
                placeholder="Search"
                aria-label="Search executions"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
            </label>

            <div className="ex-view-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                className={`ex-view-btn${viewMode === "grid" ? " ex-view-btn--active" : ""}`}
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
              >
                <img src={dashIcon("grid-view.svg")} alt="" width="16" height="16" />
              </button>
              <button
                type="button"
                className={`ex-view-btn${viewMode === "list" ? " ex-view-btn--active" : ""}`}
                onClick={() => setViewMode("list")}
                aria-label="List view"
              >
                <img src={dashIcon("list-view.svg")} alt="" width="16" height="16" />
              </button>
            </div>

            <button type="button" className="ex-filter-btn">
              <img src={dashIcon("filter.svg")} alt="" width="12" height="12" />
              <span>Filters</span>
              <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
            </button>
          </div>
        </div>

        <section className="dash-card ex-table-card" aria-label="Recent executions">
          <div className="dash-card__head">
            <h2>Recent Executions</h2>
            <button type="button" className="dash-pill-select dash-pill-select--dark">
              <span>View All Executions</span>
              <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
            </button>
          </div>

          <div className="dash-table-wrap">
            <table className="dash-table ex-table">
              <thead>
                <tr>
                  <th>Workflow</th>
                  <th>Status</th>
                  <th>Triggered By</th>
                  <th>Started At</th>
                  <th>Duration</th>
                  <th>Tokens</th>
                  <th>AI Cost</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={row.id}>
                    <td className="ex-wf-name">{row.workflow}</td>
                    <td>
                      <span className={`dash-status dash-status--${row.tone}`}>
                        <span className="dash-status__dot" />
                        <span>{row.status}</span>
                      </span>
                    </td>
                    <td>
                      <div className="dash-trigger">
                        <span>{row.triggerType}</span>
                        <span className="dash-trigger__sub">{row.triggerDetail}</span>
                      </div>
                    </td>
                    <td>{row.startedAt}</td>
                    <td>{row.duration}</td>
                    <td>{row.tokens}</td>
                    <td>{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="ex-footer">
        <p className="ex-footer__count">
          <span>Showing </span>
          <strong>1 - {filtered.length}</strong>
          <span> of 27 executions</span>
        </p>
        <div className="ex-footer__pager">
          <button type="button" className="ex-page-btn" aria-label="Previous page">
            <img src={dashIcon("arrow-back.svg")} alt="" width="16" height="16" />
          </button>
          <button type="button" className="ex-page-btn" aria-label="Next page">
            <img
              className="ex-page-btn__next"
              src={dashIcon("arrow-back.svg")}
              alt=""
              width="16"
              height="16"
            />
          </button>
        </div>
      </footer>
    </div>
  );
}