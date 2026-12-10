import "./Analytics.css";

export const ANALYTICS_TABS = [
  { id: "workflows", label: "Total Workflows" },
  { id: "runs", label: "Total Runs" },
  { id: "success-rate", label: "Success Rate" },
  { id: "ai-cost", label: "AI Cost" },
];

const ANALYTICS_DATA = {
  "ai-cost": {
    breadcrumb: "AI Cost",
    title: "AI Cost Analysis",
    summary: [
      { label: "7-Day Total", value: "$42.80" },
      { label: "Avg Daily Cost", value: "$6.11" },
      { label: "Cost / Execution", value: "$0.0037" },
      { label: "Projected Month", value: "$183.30" },
    ],
    breakdownTitle: "Cost by Model",
    breakdown: [
      { name: "GPT-4o", pct: 50.2, color: "#05b9f7" },
      { name: "Claude 3.5 Sonnet", pct: 21.8, color: "#97c6fc" },
      { name: "GPT-4o Turbo", pct: 14.5, color: "#89ebba" },
      { name: "Claude 3 Opus", pct: 8.9, color: "#ffa153" },
      { name: "Bard Ai", pct: 4.6, color: "#af76ff" },
      { name: "Emie Bot", pct: 2.1, color: "#ffce65" },
      { name: "Others", pct: 1.8, color: "#fbaaab" },
    ],
    chartTitle: "Token Usage",
    yAxis: ["$12", "$9", "$6", "$3", "$0"],
    bars: [
      { label: "Nov 12", fillPct: 96, value: "$11.50" },
      { label: "Email outreach", fillPct: 87, value: "$10.45" },
      { label: "Data Enrichment", fillPct: 76, value: "$9.12" },
      { label: "CRM Sync", fillPct: 51, value: "$6.12" },
      { label: "Support Classifier", fillPct: 38, value: "$4.56" },
      { label: "Invoice Generator", fillPct: 26, value: "$3.12" },
      { label: "Report Builder", fillPct: 16, value: "$1.92" },
    ],
    tableTitle: "Daily Cost Break by Models",
    columns: ["GPT-4o", "Claude", "Other", "Total"],
    rows: [
      { date: "May 15, 2026", spark: [12, 18, 22, 19, 25, 28, 32], values: ["$2.40", "$1.40", "$1.60", "$5.40"] },
      { date: "May 14, 2026", spark: [10, 12, 14, 22, 24, 29, 34], values: ["$3.10", "$1.20", "$1.50", "$4.80"] },
      { date: "May 13, 2026", spark: [29, 25, 22, 24, 26, 20, 14], values: ["$3.10", "$2.00", "$2.10", "$7.20"] },
      { date: "May 12, 2026", spark: [10, 15, 21, 24, 22, 27, 30], values: ["$3.90", "$2.60", "$2.60", "$9.10"] },
    ],
  },
  workflows: {
    breadcrumb: "Total Workflows",
    title: "Total Workflows Analysis",
    summary: [
      { label: "Total Workflows", value: "24" },
      { label: "Active Workflows", value: "21" },
      { label: "Avg Steps / Flow", value: "4.8" },
      { label: "New This Month", value: "+6" },
    ],
    breakdownTitle: "Workflows by Category",
    breakdown: [
      { name: "Lead Generation", pct: 33.3, color: "#05b9f7" },
      { name: "CRM & Sync", pct: 25.0, color: "#97c6fc" },
      { name: "Support & Triage", pct: 16.7, color: "#89ebba" },
      { name: "Email Outreach", pct: 12.5, color: "#ffa153" },
      { name: "Reporting", pct: 8.3, color: "#af76ff" },
      { name: "Data Enrichment", pct: 4.2, color: "#ffce65" },
    ],
    chartTitle: "Runs per Workflow",
    yAxis: ["40", "30", "20", "10", "0"],
    bars: [
      { label: "Lead Gen", fillPct: 92, value: "37 runs/d" },
      { label: "Email outreach", fillPct: 80, value: "32 runs/d" },
      { label: "Data Enrichment", fillPct: 68, value: "27 runs/d" },
      { label: "CRM Sync", fillPct: 58, value: "23 runs/d" },
      { label: "Support Classifier", fillPct: 45, value: "18 runs/d" },
      { label: "Invoice Generator", fillPct: 30, value: "12 runs/d" },
      { label: "Report Builder", fillPct: 22, value: "9 runs/d" },
    ],
    tableTitle: "Daily Workflow Activity",
    columns: ["Active", "Paused", "Draft", "Total"],
    rows: [
      { date: "May 15, 2026", spark: [16, 18, 20, 21, 22, 23, 24], values: ["21", "2", "1", "24"] },
      { date: "May 14, 2026", spark: [15, 17, 19, 20, 21, 22, 23], values: ["20", "2", "1", "23"] },
      { date: "May 13, 2026", spark: [15, 16, 18, 18, 20, 21, 22], values: ["19", "2", "1", "22"] },
      { date: "May 12, 2026", spark: [14, 15, 16, 17, 19, 20, 21], values: ["18", "2", "1", "21"] },
    ],
  },
  runs: {
    breadcrumb: "Total Runs",
    title: "Total Runs Analysis",
    summary: [
      { label: "7-Day Runs", value: "12.4K" },
      { label: "Avg Daily Runs", value: "1,771" },
      { label: "Peak Hourly", value: "342" },
      { label: "Avg Duration", value: "2.1s" },
    ],
    breakdownTitle: "Runs by Trigger Type",
    breakdown: [
      { name: "Schedule", pct: 48.4, color: "#05b9f7" },
      { name: "Webhook", pct: 26.2, color: "#97c6fc" },
      { name: "Manual", pct: 14.8, color: "#89ebba" },
      { name: "Workflow Chain", pct: 7.4, color: "#ffa153" },
      { name: "API Call", pct: 3.2, color: "#af76ff" },
    ],
    chartTitle: "Execution Volume",
    yAxis: ["4k", "3k", "2k", "1k", "0"],
    bars: [
      { label: "Lead Gen", fillPct: 94, value: "3.76k" },
      { label: "Email outreach", fillPct: 82, value: "3.28k" },
      { label: "Data Enrichment", fillPct: 70, value: "2.80k" },
      { label: "CRM Sync", fillPct: 54, value: "2.16k" },
      { label: "Support Classifier", fillPct: 36, value: "1.44k" },
      { label: "Invoice Generator", fillPct: 24, value: "960" },
      { label: "Report Builder", fillPct: 18, value: "720" },
    ],
    tableTitle: "Daily Run Breakdown",
    columns: ["Schedule", "Webhook", "Manual", "Total"],
    rows: [
      { date: "May 15, 2026", spark: [14, 18, 22, 26, 25, 29, 32], values: ["920", "510", "310", "1,740"] },
      { date: "May 14, 2026", spark: [18, 21, 19, 24, 28, 27, 30], values: ["880", "490", "290", "1,660"] },
      { date: "May 13, 2026", spark: [16, 22, 26, 29, 27, 31, 33], values: ["990", "540", "320", "1,850"] },
      { date: "May 12, 2026", spark: [20, 18, 22, 25, 29, 32, 34], values: ["1,010", "560", "340", "1,910"] },
    ],
  },
  "success-rate": {
    breadcrumb: "Success Rate",
    title: "Success Rate Analysis",
    summary: [
      { label: "Overall Rate", value: "98.7%" },
      { label: "Succeeded Runs", value: "12,239" },
      { label: "Failed Runs", value: "161" },
      { label: "Auto-Recovered", value: "94.2%" },
    ],
    breakdownTitle: "Success Rate by Model",
    breakdown: [
      { name: "GPT-4o", pct: 99.2, color: "#05b9f7" },
      { name: "Claude 3.5 Sonnet", pct: 99.0, color: "#97c6fc" },
      { name: "GPT-4o Turbo", pct: 98.4, color: "#89ebba" },
      { name: "Claude 3 Opus", pct: 97.9, color: "#ffa153" },
      { name: "Bard Ai", pct: 96.8, color: "#af76ff" },
      { name: "Emie Bot", pct: 95.5, color: "#ffce65" },
    ],
    chartTitle: "Reliability by Workflow",
    yAxis: ["100%", "75%", "50%", "25%", "0%"],
    bars: [
      { label: "CRM Sync", fillPct: 99, value: "99.6%" },
      { label: "Lead Gen", fillPct: 98, value: "99.1%" },
      { label: "Support Classifier", fillPct: 97, value: "98.8%" },
      { label: "Data Enrichment", fillPct: 96, value: "98.4%" },
      { label: "Invoice Generator", fillPct: 94, value: "97.9%" },
      { label: "Report Builder", fillPct: 92, value: "97.2%" },
      { label: "Email outreach", fillPct: 88, value: "95.6%" },
    ],
    tableTitle: "Daily Reliability Breakdown",
    columns: ["Succeeded", "Retried", "Failed", "Rate"],
    rows: [
      { date: "May 15, 2026", spark: [26, 28, 27, 29, 30, 31, 32], values: ["1,718", "14", "22", "98.7%"] },
      { date: "May 14, 2026", spark: [24, 25, 28, 27, 29, 30, 31], values: ["1,642", "11", "18", "98.9%"] },
      { date: "May 13, 2026", spark: [25, 27, 25, 26, 28, 29, 30], values: ["1,824", "18", "26", "98.6%"] },
      { date: "May 12, 2026", spark: [22, 24, 26, 28, 27, 30, 31], values: ["1,885", "16", "25", "98.7%"] },
    ],
  },
};

function Sparkline({ points, id }) {
  const width = 102;
  const height = 34;
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const span = Math.max(max - min, 1);

  const coords = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * width;
    const y = height - 4 - ((val - min) / span) * (height - 10);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const linePath = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  const areaPath = `${linePath} L${width} ${height} L0 ${height} Z`;
  const gradId = `an-spark-${id}`;

  return (
    <svg className="an-spark" width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#328efb" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#328efb" stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path d={linePath} stroke="#328efb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Analytics({ metric, onSelectMetric, search }) {
  const active = ANALYTICS_DATA[metric] || ANALYTICS_DATA["ai-cost"];
  const q = (search || "").trim().toLowerCase();

  const filteredRows = active.rows.filter((row) => {
    if (!q) return true;
    return (
      row.date.toLowerCase().includes(q) ||
      row.values.some((v) => v.toLowerCase().includes(q))
    );
  });

  return (
    <main className="an-content">
      <div className="an-top-row">
        <h1 className="an-title">{active.title}</h1>
        <div className="an-tabs" role="tablist" aria-label="Analytics categories">
          {ANALYTICS_TABS.map((tab) => {
            const isSelected = tab.id === (ANALYTICS_DATA[metric] ? metric : "ai-cost");
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`an-tab${isSelected ? " an-tab--active" : ""}`}
                onClick={() => onSelectMetric(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <section className="an-summary-grid" aria-label="Analytics summary">
        {active.summary.map((item) => (
          <article key={item.label} className="an-summary-card">
            <p className="an-summary-card__label">{item.label}</p>
            <p className="an-summary-card__value">{item.value}</p>
          </article>
        ))}
      </section>

      <section className="an-charts-grid" aria-label="Detailed charts">
        <article className="an-card an-breakdown">
          <h2 className="an-card__title">{active.breakdownTitle}</h2>
          <div className="an-breakdown__list">
            {active.breakdown.map((item) => {
              const fillWidth = Math.max(4, Math.min(100, item.pct));
              return (
                <div key={item.name} className="an-bar-row">
                  <div className="an-bar-row__head">
                    <span className="an-bar-row__name">{item.name}</span>
                    <span className="an-bar-row__pct">{item.pct}%</span>
                  </div>
                  <div className="an-bar-row__track">
                    <div
                      className="an-bar-row__fill"
                      style={{ width: `${fillWidth}%`, background: item.color }}
                    />
                    <div className="an-bar-row__rest" />
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        <article className="an-card an-vchart-card">
          <h2 className="an-card__title">{active.chartTitle}</h2>
          <div className="an-vchart">
            <div className="an-vchart__yaxis" aria-hidden="true">
              {active.yAxis.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>

            <div className="an-vchart__cols">
              {active.bars.map((bar) => (
                <div key={bar.label} className="an-vchart__col" title={`${bar.label}: ${bar.value}`}>
                  <div className="an-vchart__bar-wrap">
                    <div
                      className="an-vchart__bar-rest"
                      style={{ height: `${Math.max(4, 100 - bar.fillPct)}%` }}
                    />
                    <div
                      className="an-vchart__bar-fill"
                      style={{ height: `${bar.fillPct}%` }}
                    />
                  </div>
                  <div className="an-vchart__label-wrap">
                    <span className="an-vchart__label">{bar.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section className="an-card an-table-card" aria-label={active.tableTitle}>
        <h2 className="an-card__title">{active.tableTitle}</h2>
        <div className="an-table-wrap">
          <table className="an-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Analytics</th>
                {active.columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, idx) => (
                <tr key={row.date}>
                  <td>{row.date}</td>
                  <td>
                    <Sparkline points={row.spark} id={`${metric}-${idx}`} />
                  </td>
                  {row.values.map((val, i) => (
                    <td key={`${row.date}-${i}`}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}