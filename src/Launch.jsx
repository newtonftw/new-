import { useState } from "react";
import "./Welcome.css";
import "./Launch.css";
import FlexLogo from "./FlexLogo.jsx";
import { asset } from "./assets.js";

const TOOL_NAMES = {
  hubspot: "HubSpot",
  salesforce: "Salesforce",
  slack: "Slack",
  gmail: "Gmail",
  notion: "Notion",
  stripe: "Stripe",
};

const TOP_TILES = [
  { name: "Slack", src: "slack.png", left: 0, top: 55, w: 28, h: 28 },
  { name: "Gmail", src: "gmail.png", left: 154, top: 0, w: 28, h: 28 },
  { name: "Notion", src: "notion.png", left: 313, top: 55, w: 28, h: 28 },
];

const BOTTOM_TILES = [
  { name: "Google Drive", src: "drive.png", left: 0, top: 308, w: 28, h: 28 },
  { name: "HubSpot", src: "hubspot.png", left: 313, top: 308, w: 34, h: 34 },
];

function initialsFor(name) {
  const words = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  const single = words[0] || "DC";
  return single.slice(0, 2).toUpperCase();
}

export default function Launch({ about, areas, tools, onLaunch }) {
  const [launched, setLaunched] = useState(false);

  const company = about?.company || "DSCODE";
  const roleLine = about?.role ? `${about.role} at ${company}` : "Founder / CEO at Dscode";
  const areaText =
    Array.isArray(areas) && areas.length > 0
      ? areas.join(", ")
      : "HR & Recruiting, Customer Support, Marketing Ops";

  const toolLabels = (Array.isArray(tools) ? tools : []).map((id) => TOOL_NAMES[id] || id);
  const integrationText =
    toolLabels.length > 0
      ? `${toolLabels.length} integration${toolLabels.length > 1 ? "s" : ""} connected: ${toolLabels.join(", ")}`
      : "1 integration connected: HubSpot";
  const firstWorkflow = (Array.isArray(areas) && areas[0]) || "Lead Generation";

  const handleDashboard = () => {
    setLaunched(true);
    onLaunch?.();
  };

  return (
    <div className="page">
      <aside className="brand-panel welcome-left launch-left">
        <div className="w-content launch-content">
          <div className="w-logo">
            <FlexLogo />
          </div>

          <div className="launch-main">
            <div className="w-heading">
              <h1>You’re all set!</h1>
              <p className="launch-sub">
                Your Flex workspace is ready. Your first workflow is queued up and ready to configure
              </p>
            </div>

            <div className="launch-body">
              <div className="launch-summary">
                <p className="launch-summary__title">Your setup summary</p>

                <div className="launch-org">
                  <div className="launch-badge" aria-hidden="true">
                    {initialsFor(company)}
                  </div>
                  <div className="launch-org__text">
                    <p className="launch-org__name">{company}</p>
                    <p className="launch-org__role">{roleLine}</p>
                  </div>
                </div>

                <div className="launch-item">
                  <img src={asset("people.svg")} alt="" width="18" height="18" />
                  <p>Automating: {areaText}</p>
                </div>

                <div className="launch-item">
                  <img src={asset("spider-web.svg")} alt="" width="18" height="18" />
                  <p>{integrationText}</p>
                </div>

                <div className="launch-item">
                  <img src={asset("schema.svg")} alt="" width="18" height="18" />
                  <p>First workflow: {firstWorkflow}</p>
                </div>
              </div>

              <div className="launch-cta">
                <button type="button" className="submit" onClick={handleDashboard}>
                  Go to the dashboard
                </button>
                {launched && (
                  <p className="launch-note" role="status">
                    Workspace ready — dashboard coming soon.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="w-steps">
          <div className="w-dots" aria-hidden="true">
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot tool-dot-done" />
            <span className="w-dot-active" />
          </div>
          <p>Step 6 of 6</p>
        </div>
      </aside>

      <section className="welcome-right" aria-hidden="true">
        <div className="launch-art">
          <img
            className="launch-connectors launch-connectors--top"
            src={asset("launch-connectors.svg")}
            alt=""
            width="247"
            height="71"
          />
          <img
            className="launch-connectors launch-connectors--bottom"
            src={asset("launch-connectors.svg")}
            alt=""
            width="247"
            height="71"
          />

          {TOP_TILES.map((t) => (
            <div key={t.name} className="w-tile" style={{ left: t.left, top: t.top }}>
              <img src={asset(t.src)} alt="" style={{ width: t.w, height: t.h }} />
            </div>
          ))}

          {BOTTOM_TILES.map((t) => (
            <div key={t.name} className="w-tile" style={{ left: t.left, top: t.top }}>
              <img src={asset(t.src)} alt="" style={{ width: t.w, height: t.h }} />
            </div>
          ))}

          <div className="w-agent launch-agent">
            <div className="w-agent__icon">
              <img src={asset("stars.svg")} alt="" width="28" height="28" />
            </div>
            <div className="w-agent__text">
              <p>AI Agent</p>
              <p>Orchestrating your automations</p>
            </div>
          </div>

          <div className="launch-ready">
            <img className="launch-ready__icon" src={asset("check-badge.svg")} alt="" width="28" height="28" />
            <div className="launch-ready__text">
              <p className="launch-ready__title">Workspace Ready</p>
              <p className="launch-ready__sub">Your workspace is all set and ready to go</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
