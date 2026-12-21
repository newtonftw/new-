import { useState } from "react";
import "./TemplateModal.css";
import { asset } from "./assets.js";

const dashIcon = (name) => asset(`dash/${name}`);

const MODAL_CATEGORIES = [
  "All",
  "Sales",
  "Marketing",
  "Support",
  "Finance",
  "Communication",
  "Productivity",
  "E-commerce",
];

const MODAL_TEMPLATES = [
  {
    id: "lead-scoring",
    title: "Lead Scoring & CRM Push",
    description:
      "Score incoming leads using AI, then push high-value contacts to HubSpot automatically.",
    category: "Sales",
    iconBg: "#eef5ff",
  },
  {
    id: "ai-email",
    title: "AI Email Personalization",
    description:
      "Generate personalized cold emails using GPT-4o based on contact's Linkedin profile.",
    category: "Marketing",
    iconBg: "#e8fbf0",
  },
  {
    id: "ecommerce-sync",
    title: "E-commerce Order Sync",
    description:
      "Sync Shopify orders to fulfillment centers, update inventory, and notify customers on status changes.",
    category: "E-commerce",
    iconBg: "#e8fbf0",
  },
  {
    id: "social-scheduler",
    title: "Social Media Scheduler",
    description:
      "Create, schedule, and publish AI-generated content across Linkedin & Twitter, simultaneously.",
    category: "Marketing",
    iconBg: "#f3edff",
  },
  {
    id: "contract-review",
    title: "Contract Review Bot",
    description:
      "Use AI to review contracts, flag risky clauses, and summarize key terms for legal team review",
    category: "Productivity",
    iconBg: "#eef5ff",
  },
];

export default function TemplateModal({ onClose, onContinue }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState("blank");

  const q = search.trim().toLowerCase();
  const filtered = MODAL_TEMPLATES.filter((tpl) => {
    if (category !== "All" && tpl.category !== category) return false;
    if (!q) return true;
    return (
      tpl.title.toLowerCase().includes(q) ||
      tpl.description.toLowerCase().includes(q) ||
      tpl.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="tm-backdrop" role="dialog" aria-modal="true" aria-labelledby="tm-title" onClick={onClose}>
      <div className="tm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="tm-head">
          <div>
            <h2 id="tm-title" className="tm-title">
              Start with a template or blank
            </h2>
            <p className="tm-subtitle">
              Choose a template to get started quickly, or build your own from scratch
            </p>
          </div>
          <button type="button" className="tm-close" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        <div className="tm-controls">
          <div className="tm-search-row">
            <label className="tm-search">
              <img src={dashIcon("search.svg")} alt="" width="16" height="16" />
              <input
                type="search"
                placeholder="Search templates"
                aria-label="Search templates"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <button type="button" className="tm-filter-btn">
              <img src={dashIcon("filter.svg")} alt="" width="12" height="12" />
              <span>Filters</span>
              <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
            </button>
          </div>

          <div className="tm-tabs" role="tablist" aria-label="Template categories">
            {MODAL_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`tm-tab${active ? " tm-tab--active" : ""}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="tm-grid">
          <button
            type="button"
            className={`tm-card tm-card--blank${selectedId === "blank" ? " tm-card--selected" : ""}`}
            onClick={() => setSelectedId("blank")}
          >
            <span className="tm-blank-pill">Blank canvas</span>
            <span className="tm-blank-hint">Start from scratch</span>
          </button>

          {filtered.map((tpl) => {
            const selected = selectedId === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                className={`tm-card${selected ? " tm-card--selected" : ""}`}
                onClick={() => setSelectedId(tpl.id)}
              >
                <div className="tm-card__banner">
                  <div className="tm-card__icon-box" style={{ background: tpl.iconBg }}>
                    <img src={dashIcon("exec-graph.svg")} alt="" width="18" height="18" />
                  </div>
                </div>
                <div className="tm-card__body">
                  <h3 className="tm-card__title">{tpl.title}</h3>
                  <p className="tm-card__desc">{tpl.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="tm-footer">
          <span className="tm-count">42 templates available</span>
          <button
            type="button"
            className="tm-continue"
            onClick={() => onContinue(selectedId)}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}