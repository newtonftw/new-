import { useState } from "react";
import "./Templates.css";
import { asset } from "./assets.js";

const dashIcon = (name) => asset(`dash/${name}`);

const CATEGORIES = [
  "All",
  "Sales",
  "Marketing",
  "Finance",
  "Communication",
  "Productivity",
  "E-commerce",
];

const TEMPLATES = [
  {
    id: "lead-scoring",
    title: "Lead Scoring & CRM Push",
    description:
      "Score incoming leads using AI, then push high-value contacts to HubSpot automatically.",
    steps: "6 steps",
    uses: "1,240 uses",
    category: "Sales",
    iconBg: "#eef5ff",
  },
  {
    id: "ai-email",
    title: "AI Email Personalization",
    description:
      "Generate personalized cold emails using GPT-4o based on contact's Linkedin profile.",
    steps: "5 steps",
    uses: "980 uses",
    category: "Marketing",
    iconBg: "#e8fbf0",
  },
  {
    id: "data-enrichment",
    title: "Data Enrichment Pipeline",
    description:
      "Enrich contact and company data from Clearbit, Hunter.io, and Linkedin using a single trigger.",
    steps: "4 steps",
    uses: "641 uses",
    category: "Sales",
    iconBg: "#fff4eb",
  },
  {
    id: "customer-onboarding",
    title: "Customer Onboarding Flow",
    description:
      "Automate the full customer onboarding sequence: welcome email, setup guides, check-in reminders.",
    steps: "9 steps",
    uses: "321 uses",
    category: "Communication",
    iconBg: "#f3edff",
  },
  {
    id: "meeting-summary",
    title: "Meeting Summary AI",
    description:
      "Transcribe meetings, extract key action items using AI, and sync to Notion & CRM automatically.",
    steps: "4 steps",
    uses: "289 uses",
    category: "Productivity",
    iconBg: "#fff8e6",
  },
  {
    id: "invoice-auto",
    title: "Invoice Auto-Generation",
    description:
      "Generate PDF invoices automatically when a deal closes in Stripe or Chargebee and send via email.",
    steps: "5 steps",
    uses: "433 uses",
    category: "Finance",
    iconBg: "#e8fbfe",
  },
  {
    id: "ecommerce-sync",
    title: "E-commerce Order Sync",
    description:
      "Sync Shopify orders to fulfillment centers, update inventory, and notify customers on status changes.",
    steps: "8 steps",
    uses: "240 uses",
    category: "E-commerce",
    iconBg: "#e8fbf0",
  },
  {
    id: "social-scheduler",
    title: "Social Media Scheduler",
    description:
      "Create, schedule, and publish AI-generated content across Linkedin & Twitter, simultaneously.",
    steps: "6 steps",
    uses: "387 uses",
    category: "Marketing",
    iconBg: "#f3edff",
  },
  {
    id: "contract-review",
    title: "Contract Review Bot",
    description:
      "Use AI to review contracts, flag risky clauses, and summarize key terms for legal team review",
    steps: "5 steps",
    uses: "198 uses",
    category: "Productivity",
    iconBg: "#eef5ff",
  },
];

export default function Templates({ globalSearch }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [localSearch, setLocalSearch] = useState("");

  const query = (localSearch || globalSearch || "").trim().toLowerCase();

  const filtered = TEMPLATES.filter((tpl) => {
    if (activeCategory !== "All" && tpl.category !== activeCategory) return false;
    if (!query) return true;
    return (
      tpl.title.toLowerCase().includes(query) ||
      tpl.description.toLowerCase().includes(query) ||
      tpl.category.toLowerCase().includes(query)
    );
  });

  return (
    <main className="tp-content">
      <div className="tp-toolbar">
        <div className="tp-tabs" role="tablist" aria-label="Template categories">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                className={`tp-tab${active ? " tp-tab--active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
          <button type="button" className="tp-tab-next" aria-label="More categories">
            <img className="tp-tab-next__icon" src={dashIcon("arrow-back.svg")} alt="" width="14" height="14" />
          </button>
        </div>

        <div className="tp-toolbar__right">
          <label className="tp-search">
            <img src={dashIcon("search.svg")} alt="" width="16" height="16" />
            <input
              type="search"
              placeholder="Search templates"
              aria-label="Search templates"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
          </label>

          <button type="button" className="tp-filter-btn">
            <img src={dashIcon("filter.svg")} alt="" width="12" height="12" />
            <span>Filters</span>
            <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
          </button>
        </div>
      </div>

      <section className="tp-grid" aria-label="Workflow templates">
        {filtered.map((tpl) => (
          <article key={tpl.id} className="tp-card">
            <div className="tp-card__banner">
              <div className="tp-card__icon-box" style={{ background: tpl.iconBg }}>
                <img src={dashIcon("exec-graph.svg")} alt="" width="18" height="18" />
              </div>
            </div>

            <div className="tp-card__body">
              <h2 className="tp-card__title">{tpl.title}</h2>
              <p className="tp-card__desc">{tpl.description}</p>
            </div>

            <div className="tp-card__footer">
              <span className="tp-card__meta">
                {tpl.steps} &middot; {tpl.uses}
              </span>
              <button type="button" className="tp-use-btn">
                Use template
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}