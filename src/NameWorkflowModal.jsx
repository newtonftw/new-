import { useState } from "react";
import "./NameWorkflowModal.css";

const WORKFLOW_COLORS = [
  "#328efb",
  "#4cbd61",
  "#e32b35",
  "#ff8b3d",
  "#44ccdd",
  "#4da3ff",
  "#9b6eff",
  "#ffce65",
  "#111111",
];

export default function NameWorkflowModal({ onClose, onBack, onContinue }) {
  const [selectedColor, setSelectedColor] = useState(WORKFLOW_COLORS[0]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState(["Sales", "Marketing"]);
  const [tagInput, setTagInput] = useState("");

  const addTag = () => {
    const trimmed = tagInput.trim();
    if (!trimmed || tags.includes(trimmed)) {
      setTagInput("");
      return;
    }
    setTags([...tags, trimmed]);
    setTagInput("");
  };

  const removeTag = (tag) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div className="nw-backdrop" role="dialog" aria-modal="true" aria-labelledby="nw-title" onClick={onClose}>
      <div className="nw-modal" onClick={(e) => e.stopPropagation()}>
        <div className="nw-head">
          <div>
            <h2 id="nw-title" className="nw-title">
              Name your workflow
            </h2>
            <p className="nw-subtitle">
              Give it a clear name and description so your team knows what it does.
            </p>
          </div>
          <button type="button" className="nw-close" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        <div className="nw-field">
          <span className="nw-label">Workflow color</span>
          <div className="nw-colors">
            {WORKFLOW_COLORS.map((color) => {
              const active = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  className={`nw-color${active ? " nw-color--active" : ""}`}
                  style={{ background: color }}
                  aria-label={`Select color ${color}`}
                  aria-pressed={active}
                  onClick={() => setSelectedColor(color)}
                />
              );
            })}
            <button type="button" className="nw-color-add" aria-label="Custom color">
              +
            </button>
          </div>
        </div>

        <div className="nw-field">
          <label className="nw-label" htmlFor="nw-name-input">
            Workflow name <span className="nw-req">*</span>
          </label>
          <input
            id="nw-name-input"
            type="text"
            className="nw-input"
            placeholder="Lead Scoring & CRM Push"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="nw-field">
          <label className="nw-label" htmlFor="nw-desc-input">
            Description
          </label>
          <textarea
            id="nw-desc-input"
            className="nw-textarea"
            rows={4}
            placeholder="What does this workflow do? who is it for?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="nw-field">
          <span className="nw-label">Tags</span>
          {tags.length > 0 && (
            <div className="nw-tags">
              {tags.map((tag) => (
                <span key={tag} className="nw-tag">
                  <span>{tag}</span>
                  <button
                    type="button"
                    className="nw-tag-remove"
                    aria-label={`Remove ${tag}`}
                    onClick={() => removeTag(tag)}
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          )}
          <div className="nw-tag-row">
            <input
              type="text"
              className="nw-input"
              placeholder="Add tag and press Enter"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTag();
                }
              }}
            />
            <button type="button" className="nw-add-btn" onClick={addTag}>
              Add
            </button>
          </div>
        </div>

        <div className="nw-footer">
          <button type="button" className="nw-back-btn" onClick={onBack}>
            Back
          </button>
          <button
            type="button"
            className="nw-continue-btn"
            onClick={() => onContinue({ name, description, color: selectedColor, tags })}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}