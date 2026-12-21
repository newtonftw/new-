import { useState } from "react";
import "./WorkflowBuilder.css";
import { asset } from "./assets.js";

const dashIcon = (name) => asset(`dash/${name}`);

export default function WorkflowBuilder({ workflowName, onBack }) {
  const [isActive, setIsActive] = useState(true);
  const [schedule, setSchedule] = useState("15 minutes");
  const [model, setModel] = useState("GPT-4o");
  const [prompt, setPrompt] = useState("You are a helpfull assistant that..");
  const [outputVar, setOutputVar] = useState("ai_output");
  const [crm, setCrm] = useState("HubSpot");
  const [action, setAction] = useState("Create contact");
  const [mapping, setMapping] = useState(
    '{\n  "email": "{{email}}",\n  "firstname": "{{first_name}}"\n}'
  );

  return (
    <div className="wb-shell">
      <header className="wb-header">
        <div className="wb-header__left">
          <button type="button" className="dash-icon-btn" onClick={onBack} aria-label="Back to Workflows">
            <img src={dashIcon("arrow-back.svg")} alt="" width="18" height="18" />
          </button>
          <span className="wb-crumb">
            Workflows / <strong>{workflowName || "Lead Scoring & CRM Push"}</strong>
          </span>
        </div>

        <div className="wb-header__right">
          <button
            type="button"
            className="wb-active-toggle"
            onClick={() => setIsActive((v) => !v)}
            aria-pressed={isActive}
          >
            <span className={`wb-active-dot${isActive ? " wb-active-dot--on" : ""}`} />
            <span>Active</span>
            <span className={`wb-switch${isActive ? " wb-switch--on" : ""}`}>
              <span className="wb-switch__thumb" />
            </span>
          </button>

          <button type="button" className="dash-icon-btn" aria-label="Workflow settings">
            <img src={dashIcon("nav-settings.svg")} alt="" width="18" height="18" />
          </button>

          <button type="button" className="wb-run-btn">
            <span>▶</span>
            <span>Run</span>
          </button>

          <button type="button" className="wb-publish-btn">
            <span>Publish workflow</span>
            <img className="dash-chev" src={dashIcon("chevron-white.svg")} alt="" width="14" height="14" />
          </button>
        </div>
      </header>

      <div className="wb-canvas">
        <div className="wb-flow">
          <article className="wb-node">
            <div className="wb-node__head">
              <span className="wb-node__icon">⏱</span>
              <div>
                <p className="wb-node__title">Trigger</p>
                <p className="wb-node__sub">Schedule</p>
              </div>
            </div>
            <div className="wb-node__body">
              <label className="wb-field-label">
                <span>Schedule</span>
                <select className="wb-select" value={schedule} onChange={(e) => setSchedule(e.target.value)}>
                  <option>15 minutes</option>
                  <option>Hourly</option>
                  <option>Daily at 9:00 AM</option>
                </select>
              </label>
            </div>
          </article>

          <div className="wb-connector">
            <div className="wb-line">
              <span className="wb-dot wb-dot--left" />
              <span className="wb-dot wb-dot--right" />
            </div>
            <button type="button" className="wb-add-step-pill">
              + Add step
            </button>
          </div>

          <article className="wb-node">
            <div className="wb-node__head">
              <span className="wb-node__icon">✳</span>
              <div>
                <p className="wb-node__title">AI Model</p>
                <p className="wb-node__sub">GPT-4o</p>
              </div>
            </div>
            <div className="wb-node__body">
              <label className="wb-field-label">
                <span>Model</span>
                <select className="wb-select" value={model} onChange={(e) => setModel(e.target.value)}>
                  <option>GPT-4o</option>
                  <option>Claude 3.5 Sonnet</option>
                  <option>GPT-4o Turbo</option>
                </select>
              </label>
              <label className="wb-field-label">
                <span>System prompt</span>
                <textarea
                  className="wb-textarea"
                  rows={3}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </label>
              <label className="wb-field-label">
                <span>Output Variable</span>
                <input
                  type="text"
                  className="wb-input"
                  value={outputVar}
                  onChange={(e) => setOutputVar(e.target.value)}
                />
              </label>
              <button type="button" className="wb-node-btn">
                Save Step
              </button>
            </div>
          </article>

          <div className="wb-connector">
            <div className="wb-line">
              <span className="wb-dot wb-dot--left" />
              <span className="wb-dot wb-dot--right" />
            </div>
            <button type="button" className="wb-add-step-pill">
              + Add step
            </button>
          </div>

          <article className="wb-node">
            <div className="wb-node__head">
              <span className="wb-node__icon">▤</span>
              <div>
                <p className="wb-node__title">CRM Update</p>
                <p className="wb-node__sub">HubSpot</p>
              </div>
            </div>
            <div className="wb-node__body">
              <label className="wb-field-label">
                <span>CRM</span>
                <select className="wb-select" value={crm} onChange={(e) => setCrm(e.target.value)}>
                  <option>HubSpot</option>
                  <option>Salesforce</option>
                </select>
              </label>
              <label className="wb-field-label">
                <span>Action</span>
                <select className="wb-select" value={action} onChange={(e) => setAction(e.target.value)}>
                  <option>Create contact</option>
                  <option>Update contact</option>
                </select>
              </label>
              <label className="wb-field-label">
                <span>Field Mapping (JSON)</span>
                <textarea
                  className="wb-textarea wb-textarea--mono"
                  rows={4}
                  value={mapping}
                  onChange={(e) => setMapping(e.target.value)}
                />
              </label>
              <button type="button" className="wb-node-btn">
                Edit
              </button>
            </div>
          </article>
        </div>

        <div className="wb-dock" role="toolbar" aria-label="Canvas tools">
          <button type="button" className="wb-dock-btn" aria-label="Run">
            <img src={dashIcon("nav-executions.svg")} alt="" width="18" height="18" />
          </button>
          <span className="wb-dock-sep" />
          <button type="button" className="wb-dock-btn" aria-label="Search">
            <img src={dashIcon("search.svg")} alt="" width="16" height="16" />
          </button>
          <span className="wb-dock-sep" />
          <button type="button" className="wb-dock-btn wb-dock-btn--active" aria-label="Select">
            ▸
          </button>
          <button type="button" className="wb-dock-btn" aria-label="Notes">
            <img src={dashIcon("nav-reports.svg")} alt="" width="16" height="16" />
          </button>
          <button type="button" className="wb-dock-btn" aria-label="Fit view">
            ⛶
          </button>
          <span className="wb-dock-sep" />
          <button type="button" className="wb-dock-btn" aria-label="AI assistant">
            <img src={dashIcon("nav-agents.svg")} alt="" width="16" height="16" />
          </button>
          <span className="wb-dock-sep" />
          <button type="button" className="wb-dock-add">
            <img src={dashIcon("plus-white.svg")} alt="" width="11" height="11" />
            <span>Add step</span>
          </button>
        </div>
      </div>
    </div>
  );
}