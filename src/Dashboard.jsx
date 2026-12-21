import { useState } from "react";
import "./Dashboard.css";
import Analytics, { ANALYTICS_TABS } from "./Analytics.jsx";
import Workflows from "./Workflows.jsx";
import Executions from "./Executions.jsx";
import Schedules from "./Schedules.jsx";
import Templates from "./Templates.jsx";
import TemplateModal from "./TemplateModal.jsx";
import NameWorkflowModal from "./NameWorkflowModal.jsx";
import TriggerModal from "./TriggerModal.jsx";
import WorkflowBuilder from "./WorkflowBuilder.jsx";
import { asset } from "./assets.js";

const dashIcon = (name) => asset(`dash/${name}`);

const NAV_SECTIONS = [
  {
    title: "Dashboard",
    items: [
      { id: "overview", label: "Overview", icon: "nav-overview.svg" },
      { id: "analytics", label: "Analytics", icon: "nav-analytics.svg" },
    ],
  },
  {
    title: "Automation",
    items: [
      { id: "workflows", label: "Workflows", icon: "nav-workflows.svg" },
      { id: "executions", label: "Executions", icon: "nav-executions.svg" },
      { id: "schedules", label: "Schedules", icon: "nav-schedules.svg" },
      { id: "templates", label: "Templates", icon: "nav-templates.svg" },
    ],
  },
  {
    title: "Others",
    items: [
      { id: "integrations", label: "Integrations", icon: "nav-integrations.svg" },
      { id: "emails", label: "Emails", icon: "nav-emails.svg" },
      { id: "agents", label: "Agents", icon: "nav-agents.svg" },
      { id: "reports", label: "Reports", icon: "nav-reports.svg" },
      { id: "settings", label: "Settings", icon: "nav-settings.svg" },
    ],
  },
];

const KPIS = [
  {
    metricId: "workflows",
    label: "Total workflows",
    value: "24",
    range: "Nov 15 - Nov 21",
    delta: "14%",
    color: "#7f6eff",
    icon: "stat-workflows.svg",
  },
  {
    metricId: "runs",
    label: "Total Runs",
    value: "12.4K",
    range: "Nov 15 - Nov 21",
    delta: "18.6%",
    color: "#7f6eff",
    icon: "stat-runs.svg",
  },
  {
    metricId: "success-rate",
    label: "Success Rate",
    value: "98.7%",
    range: "Nov 15 - Nov 21",
    delta: "2.1%",
    color: "#4cbd61",
    icon: "stat-success.svg",
  },
  {
    metricId: "ai-cost",
    label: "AI Cost",
    value: "$42.80",
    range: "Nov 15 - Nov 21",
    delta: "8.3%",
    color: "#44ccdd",
    icon: "stat-cost.svg",
  },
];

const MODELS = [
  { name: "GPT-4o", tokens: "6.2M", share: "50.2%", color: "#05b9f7", flex: 160 },
  { name: "Claude 3.5 Sonnet", tokens: "2.7M", share: "21.8%", color: "#97c6fc", flex: 100 },
  { name: "GPT-4o Turbo", tokens: "1.8M", share: "14.5%", color: "#89ebba", flex: 74 },
  { name: "Claude 3 Opus", tokens: "1.1M", share: "8.9%", color: "#ffa153", flex: 60 },
  { name: "Bard Ai", tokens: "0.45M", share: "4.6%", color: "#af76ff", flex: 35 },
  { name: "Emie Bot", tokens: "0.28M", share: "2.1%", color: "#ffce65", flex: 27 },
  { name: "Others", tokens: "0.6M", share: "1.8%", color: "#fbaaab", flex: 20 },
];

const TOKEN_DAYS = [
  { day: "Nov 12", input: 65, output: 65, total: "640k" },
  { day: "Nov 13", input: 56, output: 56, total: "540k" },
  { day: "Nov 14", input: 72, output: 72, total: "710k" },
  { day: "Nov 15", input: 100, output: 100, total: "980k" },
  { day: "Nov 16", input: 72, output: 72, total: "710k" },
  { day: "Nov 17", input: 56, output: 56, total: "540k" },
  { day: "Nov 18", input: 82, output: 82, total: "800k" },
];

const EXECUTIONS = [
  {
    name: "Lead Generation Workflow",
    icon: "exec-auto.svg",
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
    name: "Email Outreach Agent",
    icon: "exec-share.svg",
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
    name: "CRM Sync",
    icon: "exec-sync.svg",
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
    name: "Slack Notification Sender",
    icon: "exec-graph.svg",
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
    name: "Data Enrichment Flow",
    icon: "exec-network.svg",
    status: "Running",
    tone: "running",
    triggerType: "Manual",
    triggerDetail: "hello@dscode.studio",
    startedAt: "Nov 18,2026 9:14 AM",
    duration: "3.7s",
    tokens: "643",
    cost: "$0.06",
  },
];

function initialsFor(name) {
  const words = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return (words[0] || "DC").slice(0, 2).toUpperCase();
}

export default function Dashboard({ user, about }) {
  const [activeNav, setActiveNav] = useState("overview");
  const [analyticsMetric, setAnalyticsMetric] = useState("ai-cost");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [createStep, setCreateStep] = useState(null);
  const [workflowName, setWorkflowName] = useState("Lead Scoring & CRM Push");
  const [search, setSearch] = useState("");
  const [activeDay, setActiveDay] = useState("Nov 15");
  const [modelPeriod, setModelPeriod] = useState("This Week");
  const [tokenPeriod, setTokenPeriod] = useState("Daily");

  const company = about?.company || "DSCODE";
  const email = user?.email || "hello@dscode.studio";

  const filteredExecutions = EXECUTIONS.filter((row) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      row.name.toLowerCase().includes(q) ||
      row.status.toLowerCase().includes(q) ||
      row.triggerType.toLowerCase().includes(q) ||
      row.triggerDetail.toLowerCase().includes(q)
    );
  });

  return (
    <div className="dash">
      <aside
        className={`dash-sidebar${sidebarCollapsed ? " dash-sidebar--collapsed" : ""}`}
        aria-label="Primary navigation"
      >
        <div className="dash-sidebar__top">
          {sidebarCollapsed ? (
            <div className="dash-brand dash-brand--collapsed">
              <button
                type="button"
                className="dash-brand__mark-btn"
                onClick={() => setSidebarCollapsed(false)}
                aria-label="Expand sidebar"
                aria-expanded="false"
                title="Expand sidebar"
              >
                <img
                  className="dash-brand__mark-img"
                  src={asset("logo.png")}
                  alt="Flex"
                  width="123"
                  height="43"
                />
              </button>
              <span className="dash-sidebar__divider" aria-hidden="true" />
            </div>
          ) : (
            <div className="dash-brand">
              <button type="button" className="dash-brand__switch" aria-label="Switch workspace">
                <img className="dash-brand__logo" src={asset("logo.png")} alt="Flex" width="103" height="36" />
                <img className="dash-brand__chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
              </button>
              <button
                type="button"
                className="dash-collapse"
                onClick={() => setSidebarCollapsed(true)}
                aria-label="Collapse sidebar"
                aria-expanded="true"
                title="Collapse sidebar"
              >
                <img src={dashIcon("panel-left.svg")} alt="" width="24" height="24" />
              </button>
            </div>
          )}

          <nav className="dash-nav">
            {NAV_SECTIONS.map((section, sectionIdx) => (
              <div key={section.title} className="dash-nav__group">
                {sidebarCollapsed && sectionIdx > 0 && (
                  <span className="dash-sidebar__divider" aria-hidden="true" />
                )}
                {!sidebarCollapsed && <p className="dash-nav__heading">{section.title}</p>}
                <ul className="dash-nav__list">
                  {section.items.map((item) => {
                    const active = activeNav === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          className={`dash-nav__item${active ? " dash-nav__item--active" : ""}`}
                          aria-current={active ? "page" : undefined}
                          aria-label={sidebarCollapsed ? item.label : undefined}
                          title={sidebarCollapsed ? item.label : undefined}
                          onClick={() => setActiveNav(item.id)}
                        >
                          <img src={dashIcon(item.icon)} alt="" width="20" height="20" />
                          {!sidebarCollapsed && <span>{item.label}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="dash-sidebar__bottom">
          {sidebarCollapsed && <span className="dash-sidebar__divider" aria-hidden="true" />}
          <button
            type="button"
            className="dash-workspace"
            title={sidebarCollapsed ? `${company} (${email})` : undefined}
            aria-label={sidebarCollapsed ? `${company} workspace` : undefined}
          >
            <span className="dash-workspace__badge" aria-hidden="true">
              {initialsFor(company)}
            </span>
            {!sidebarCollapsed && (
              <>
                <span className="dash-workspace__meta">
                  <span className="dash-workspace__name">{company}</span>
                  <span className="dash-workspace__email">{email}</span>
                </span>
                <img className="dash-workspace__chev" src={dashIcon("chevron-down.svg")} alt="" width="16" height="16" />
              </>
            )}
          </button>
        </div>
      </aside>

      <div className="dash-main">
        {activeNav === "builder" ? (
          <WorkflowBuilder
            workflowName={workflowName}
            onBack={() => {
              setActiveNav("workflows");
              setSidebarCollapsed(false);
            }}
          />
        ) : (
        <>
        <header className="dash-header">
          <div className="dash-header__left">
            {activeNav === "templates" ? (
              <h1 className="dash-header__title">Templates</h1>
            ) : (
              <>
                {activeNav === "analytics" && (
                  <div className="dash-crumb">
                    <button
                      type="button"
                      className="dash-icon-btn"
                      aria-label="Back to Overview"
                      onClick={() => setActiveNav("overview")}
                    >
                      <img src={dashIcon("arrow-back.svg")} alt="" width="18" height="18" />
                    </button>
                    <span className="dash-crumb__text">
                      Analytics / {(ANALYTICS_TABS.find((t) => t.id === analyticsMetric) || ANALYTICS_TABS[3]).label}
                    </span>
                  </div>
                )}
                <label className="dash-search">
                  <img src={dashIcon("search.svg")} alt="" width="16" height="16" />
                  <input
                    type="search"
                    placeholder="Search"
                    aria-label={activeNav === "analytics" ? "Search analytics" : "Search executions"}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </label>
              </>
            )}
          </div>

          <div className="dash-header__actions">
            <button type="button" className="dash-icon-btn" aria-label="Notifications">
              <img src={dashIcon("bell.svg")} alt="" width="18" height="18" />
            </button>
            <button type="button" className="dash-date-btn">
              <img src={dashIcon("calendar.svg")} alt="" width="12" height="12" />
              <span>Oct 24 - Nov 24, 2026</span>
              <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
            </button>
            <button
              type="button"
              className="dash-create-btn"
              onClick={() => setCreateStep("template")}
            >
              <img src={dashIcon("plus-white.svg")} alt="" width="12" height="12" />
              <span>Create workflow</span>
              <img className="dash-chev" src={dashIcon("chevron-white.svg")} alt="" width="14" height="14" />
            </button>
          </div>
        </header>

        {activeNav === "analytics" ? (
          <Analytics
            metric={analyticsMetric}
            onSelectMetric={setAnalyticsMetric}
            search={search}
          />
        ) : activeNav === "workflows" ? (
          <Workflows
            globalSearch={search}
            onUseTemplate={() => setCreateStep("template")}
            onCreateNew={() => setCreateStep("name")}
          />
        ) : activeNav === "executions" ? (
          <Executions globalSearch={search} />
        ) : activeNav === "schedules" ? (
          <Schedules globalSearch={search} />
        ) : activeNav === "templates" ? (
          <Templates globalSearch={search} />
        ) : (
        <main className="dash-content">
          <section className="dash-kpis" aria-label="Key metrics">
            {KPIS.map((kpi) => (
              <article
                key={kpi.label}
                className="dash-kpi dash-kpi--clickable"
                role="button"
                tabIndex={0}
                onClick={() => {
                  setAnalyticsMetric(kpi.metricId);
                  setActiveNav("analytics");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setAnalyticsMetric(kpi.metricId);
                    setActiveNav("analytics");
                  }
                }}
              >
                <div className="dash-kpi__top">
                  <div className="dash-kpi__title">
                    <span className="dash-kpi__icon" style={{ background: kpi.color }}>
                      <img src={dashIcon(kpi.icon)} alt="" width="12" height="12" />
                    </span>
                    <span>{kpi.label}</span>
                  </div>
                  <button
                    type="button"
                    className="dash-kebab"
                    aria-label={`${kpi.label} options`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img src={dashIcon("kebab.svg")} alt="" width="16" height="16" />
                  </button>
                </div>
                <p className="dash-kpi__value">{kpi.value}</p>
                <div className="dash-kpi__bottom">
                  <span className="dash-kpi__range">{kpi.range}</span>
                  <span className="dash-trend">
                    <img src={dashIcon("trend-up.svg")} alt="" width="16" height="16" />
                    <span>{kpi.delta}</span>
                  </span>
                </div>
              </article>
            ))}
          </section>

          <section className="dash-charts" aria-label="Usage analytics">
            <article className="dash-card dash-models">
              <div className="dash-models__table">
                {MODELS.map((m) => (
                  <div key={m.name} className="dash-model-row">
                    <div className="dash-model-row__name">
                      <span className="dash-swatch" style={{ background: m.color }} />
                      <span>{m.name}</span>
                    </div>
                    <span className="dash-model-row__tokens">{m.tokens}</span>
                    <span className="dash-model-row__share">{m.share}</span>
                  </div>
                ))}
              </div>

              <div className="dash-models__footer">
                <div className="dash-card__head">
                  <h2>Top AI Models by Usage</h2>
                  <button
                    type="button"
                    className="dash-pill-select"
                    onClick={() => setModelPeriod((p) => (p === "This Week" ? "This Month" : "This Week"))}
                  >
                    <span>{modelPeriod}</span>
                    <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
                  </button>
                </div>

                <div className="dash-models__total">
                  <span className="dash-models__num">12.4M</span>
                  <span className="dash-models__label">Total Tokens</span>
                </div>

                <div className="dash-segments" role="img" aria-label="Token share across AI models">
                  {MODELS.map((m) => (
                    <span
                      key={m.name}
                      className="dash-segment"
                      style={{ background: m.color, flexGrow: m.flex }}
                      title={`${m.name}: ${m.tokens} (${m.share})`}
                    />
                  ))}
                </div>
              </div>
            </article>

            <article className="dash-card dash-usage">
              <div className="dash-usage__head">
                <div className="dash-card__head">
                  <h2>Token Usage</h2>
                  <button
                    type="button"
                    className="dash-pill-select"
                    onClick={() => setTokenPeriod((p) => (p === "Daily" ? "Weekly" : "Daily"))}
                  >
                    <span>{tokenPeriod}</span>
                    <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
                  </button>
                </div>

                <div className="dash-legend">
                  <span className="dash-legend__item">
                    <span className="dash-swatch" style={{ background: "#97c6fc" }} />
                    <span>Input Tokens</span>
                  </span>
                  <span className="dash-legend__item">
                    <span className="dash-swatch" style={{ background: "#328efb" }} />
                    <span>Output Tokens</span>
                  </span>
                </div>
              </div>

              <div className="dash-chart">
                <div className="dash-chart__yaxis" aria-hidden="true">
                  <span>1M</span>
                  <span>750K</span>
                  <span>500K</span>
                  <span>250K</span>
                  <span>0%</span>
                </div>

                <div className="dash-chart__bars">
                  {TOKEN_DAYS.map((d) => {
                    const selected = activeDay === d.day;
                    return (
                      <button
                        key={d.day}
                        type="button"
                        className={`dash-bar-col${selected ? " dash-bar-col--active" : ""}`}
                        onClick={() => setActiveDay(d.day)}
                        aria-label={`${d.day}: ${d.total} tokens`}
                      >
                        <div className="dash-bar-stack">
                          {selected && <span className="dash-tooltip">{d.total}</span>}
                          <span className="dash-bar dash-bar--input" style={{ height: d.input }} />
                          <span className="dash-bar dash-bar--output" style={{ height: d.output }} />
                        </div>
                        <span className="dash-bar__label">{d.day}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          </section>

          <section className="dash-card dash-execs" aria-label="Recent executions">
            <div className="dash-card__head">
              <h2>Recent Executions</h2>
              <button
                type="button"
                className="dash-pill-select dash-pill-select--dark"
                onClick={() => setActiveNav("executions")}
              >
                <span>View All Executions</span>
                <img className="dash-chev" src={dashIcon("chevron-down.svg")} alt="" width="14" height="14" />
              </button>
            </div>

            <div className="dash-table-wrap">
              <table className="dash-table">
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
                  {filteredExecutions.map((row) => (
                    <tr key={row.name}>
                      <td>
                        <div className="dash-wf">
                          <span className="dash-wf__icon">
                            <img src={dashIcon(row.icon)} alt="" width="16" height="16" />
                          </span>
                          <span>{row.name}</span>
                        </div>
                      </td>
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
        )}
        </>
        )}
      </div>
      {createStep === "template" && (
        <TemplateModal
          onClose={() => setCreateStep(null)}
          onContinue={() => setCreateStep("name")}
        />
      )}
      {createStep === "name" && (
        <NameWorkflowModal
          onClose={() => setCreateStep(null)}
          onBack={() => setCreateStep("template")}
          onContinue={(data) => {
            if (data?.name?.trim()) setWorkflowName(data.name.trim());
            setCreateStep("trigger");
          }}
        />
      )}
      {createStep === "trigger" && (
        <TriggerModal
          onClose={() => setCreateStep(null)}
          onBack={() => setCreateStep("name")}
          onContinue={() => {
            setCreateStep(null);
            setActiveNav("builder");
            setSidebarCollapsed(true);
          }}
        />
      )}
    </div>
  );
}