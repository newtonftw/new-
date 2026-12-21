import { useState } from "react";
import "./Workflows.css";
import { asset } from "./assets.js";

const dashIcon = (name) => asset(`dash/${name}`);

const WORKFLOWS = [
  {
    id: "lead-gen",
    name: "Lead Generation Workflow",
    description:
      "Scrapes linkedin profiles, enriches contact data, and pushes qualified leads to HubSpot CRM.",
    tags: ["CRM", "Linkedin"],
    lastRun: "2 min ago",
    totalRuns: "2,840",
    success: "99.2%",
    successTone: "green",
    status: "active",
    iconBg: "#e6f2ff",
  },
  {
    id: "email-outreach",
    name: "Email Outreach Agent",
    description:
      "Personalizes and sends automated follow-up emails based on user behavior signals",
    tags: ["Email", "Sales"],
    lastRun: "8 min ago",
    totalRuns: "1,920",
    success: "96.1%",
    successTone: "orange",
    status: "active",
    iconBg: "#e0fff0",
  },
  {
    id: "crm-sync",
    name: "CRM Sync",
    description:
      "Syncs contact records and deal pipeline status between Salesforce and HubSpot in real time",
    tags: ["CRM", "Sync"],
    lastRun: "1 hr ago",
    totalRuns: "1,680",
    success: "99.8%",
    successTone: "green",
    status: "active",
    iconBg: "#f2ebff",
  },
  {
    id: "data-enrichment",
    name: "Data Enrichment Flow",
    description:
      "Enriches company and contact data using Clearbit, hunter.io, and linkedin",
    tags: ["Data", "Enrichment"],
    lastRun: "15 min ago",
    totalRuns: "1,240",
    success: "97.5%",
    successTone: "orange",
    status: "active",
    iconBg: "#fff3e6",
  },
  {
    id: "slack-notifier",
    name: "Slack Notification Sender",
    description:
      "Sends automated alerts and digest reports to configured Slack channels.",
    tags: ["Slack", "Notifications"],
    lastRun: "3 days ago",
    totalRuns: "980",
    success: "100%",
    successTone: "green",
    status: "paused",
    iconBg: "#e6f2ff",
  },
  {
    id: "invoice-gen",
    name: "Invoice Generator",
    description:
      "Creates and sends PDF invoices to clients after deal closure events in Stripe",
    tags: ["Finance", "Stripe"],
    lastRun: "4 hr ago",
    totalRuns: "740",
    success: "98.3%",
    successTone: "green",
    status: "active",
    iconBg: "#e6fbff",
  },
  {
    id: "social-poster",
    name: "Social Media Poster",
    description:
      "Schedules and publishes content across Linkedin, Twitter, and Facebook.",
    tags: ["Social", "Marketing"],
    lastRun: "Never",
    totalRuns: "0",
    success: "N/A",
    successTone: "green",
    status: "draft",
    iconBg: "#f2ebff",
  },
  {
    id: "support-classifier",
    name: "Support Ticket Classifier",
    description:
      "Uses Claude AI to categorize and route incoming support tickets to the right team.",
    tags: ["Support", "Ai"],
    lastRun: "30 min ago",
    totalRuns: "512",
    success: "99.6%",
    successTone: "green",
    status: "active",
    iconBg: "#e0fff0",
  },
];

const FILTER_TABS = [
  { id: "all", label: "All (8)" },
  { id: "active", label: "Active (6)" },
  { id: "paused", label: "Paused (1)" },
  { id: "draft", label: "Draft (1)" },
];

export default function Workflows({ globalSearch, onUseTemplate, onCreateNew }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [localSearch, setLocalSearch] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const query = (localSearch || globalSearch || "").trim().toLowerCase();

  const filtered = WORKFLOWS.filter((wf) => {
    if (statusFilter !== "all" && wf.status !== statusFilter) return false;
    if (!query) return true;
    return (
      wf.name.toLowerCase().includes(query) ||
      wf.description.toLowerCase().includes(query) ||
      wf.tags.some((t) => t.toLowerCase().includes(query))
    );
  });

  return (
    <div className="wf-shell">
      <main className="wf-content">
        <div className="wf-toolbar">
          <div className="wf-tabs" role="tablist" aria-label="Workflow status">
            {FILTER_TABS.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`wf-tab${active ? " wf-tab--active" : ""}`}
                  onClick={() => setStatusFilter(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="wf-toolbar__right">
            <label className="wf-search">
              <img src={dashIcon("search.svg")} alt="" width="16" height="16" />
              <input
                type="search"
                placeholder="Search"
                aria-label="Search workflows"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
            </label>

            <div className="wf-view-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                className={`wf-view-btn${viewMode === "grid" ? " wf-view-btn--active" : ""}`}
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
              >
                <img src={dashIcon("grid-view.svg")} alt="" width="16" height="16" />
              </button>
              <button
                type="button"
                className={`wf-view-btn${viewMode === "list" ? " wf-view-btn--active" : ""}`}
                onClick={() => setViewMode("list")}
                aria-label="List view"
              >
                <img src={dashIcon("list-view.svg")} alt="" width="16" height="16" />
              </button>
            </div>

            <button type="button" className="wf-filter-btn">
              <img src={dashIcon("filter.svg")} alt="" width="12" height="12" />
              <span>Filters</span>
              <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
            </button>
          </div>
        </div>

        <section
          className={viewMode === "list" ? "wf-list" : "wf-grid"}
          aria-label="Workflows list"
        >
          {viewMode === "grid" && (
            <article className="wf-card wf-card--create">
              <div className="wf-create-actions">
                <button type="button" className="wf-btn wf-btn--secondary" onClick={onUseTemplate}>
                  Use template
                </button>
                <button type="button" className="wf-btn wf-btn--primary" onClick={onCreateNew}>
                  Create New
                </button>
              </div>
              <p className="wf-create-hint">Build from scratch or use a template</p>
            </article>
          )}

          {filtered.map((wf) => (
            <article key={wf.id} className="wf-card">
              <div className="wf-card__head">
                <div className="wf-card__title-wrap">
                  <span className="wf-card__icon" style={{ background: wf.iconBg }}>
                    <img src={dashIcon("exec-graph.svg")} alt="" width="16" height="16" />
                  </span>
                  <h2 className="wf-card__title">{wf.name}</h2>
                </div>
                <button type="button" className="dash-kebab" aria-label={`${wf.name} options`}>
                  <img src={dashIcon("kebab.svg")} alt="" width="16" height="16" />
                </button>
              </div>

              <p className="wf-card__desc">{wf.description}</p>

              <div className="wf-card__tags">
                {wf.tags.map((tag) => (
                  <span key={tag} className="wf-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="wf-card__stats">
                <div className="wf-stat">
                  <span className="wf-stat__label">Last run</span>
                  <span className="wf-stat__val">{wf.lastRun}</span>
                </div>
                <div className="wf-stat">
                  <span className="wf-stat__label">Total runs</span>
                  <span className="wf-stat__val">{wf.totalRuns}</span>
                </div>
                <div className="wf-stat wf-stat--right">
                  <span className="wf-stat__label">Success</span>
                  <span className={`wf-stat__val wf-stat__val--${wf.successTone}`}>
                    {wf.success}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="wf-footer">
        <p className="wf-footer__count">
          <span>Showing </span>
          <strong>1 - {filtered.length}</strong>
          <span> of 28 workflows</span>
        </p>
        <div className="wf-footer__pager">
          <button type="button" className="wf-page-btn" aria-label="Previous page">
            <img src={dashIcon("arrow-back.svg")} alt="" width="16" height="16" />
          </button>
          <button type="button" className="wf-page-btn" aria-label="Next page">
            <img
              className="wf-page-btn__next"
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