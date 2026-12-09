import { useState } from "react";
import "./About.css";
import FlexLogo from "./FlexLogo.jsx";
import { asset } from "./assets.js";

const ROLES = [
  "Founder / CEO",
  "Product Manager",
  "Marketing Manager",
  "Sales Manager",
  "Developer / Engineer",
  "Operations Manager",
  "Customer Success",
  "Other",
];

const TEAM_SIZES = [
  "Just me",
  "2-10 people",
  "11-50 people",
  "51-200 people",
  "200+ people",
];

const FIELD_ORDER = ["firstName", "lastName", "company", "role"];

function validate(form) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = "Please enter your first name.";
  if (!form.lastName.trim()) errors.lastName = "Please enter your last name.";
  if (!form.company.trim()) errors.company = "Please enter your company name.";
  if (!form.role) errors.role = "Please select your role.";
  return errors;
}

function TextInput({ id, label, required = false, placeholder, value, onChange, autoComplete, error }) {
  return (
    <div className="about-field">
      <label htmlFor={id}>
        {label}
        {required && (
          <span className="about-required" aria-hidden="true">
            {" *"}
          </span>
        )}
      </label>
      <div className={`about-input${error ? " input--error" : ""}`}>
        <input
          id={id}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </div>
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function About({ initialValues, onContinue }) {
  const [form, setForm] = useState({
    firstName: initialValues?.firstName || "",
    lastName: initialValues?.lastName || "",
    company: initialValues?.company || "",
    role: initialValues?.role || "",
    teamSize: initialValues?.teamSize || "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  const errors = submitted ? validate(form) : {};

  const update = (key) => (e) => {
    setSaved(false);
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  const selectRole = (role) => {
    setSaved(false);
    setForm((f) => ({ ...f, role }));
  };

  const toggleTeamSize = (teamSize) => {
    setSaved(false);
    setForm((f) => ({ ...f, teamSize: f.teamSize === teamSize ? "" : teamSize }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(form);
    const first = FIELD_ORDER.find((key) => found[key]);
    if (first) {
      document.getElementById(first === "role" ? "role-0" : first)?.focus();
      return;
    }
    setSaved(true);
    onContinue?.({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      company: form.company.trim(),
      role: form.role,
      teamSize: form.teamSize,
    });
  };

  return (
    <div className="page">
      <aside className="brand-panel about-left">
        <div className="about-inner">
          <div className="about-top">
            <div className="about-logo">
              <FlexLogo />
            </div>

            <div className="about-heading">
              <h1>Tell us about yourself</h1>
              <p>We’ll personalize your experience based on your role and team.</p>
            </div>

            <form className="about-form" onSubmit={handleSubmit} noValidate>
              <div className="about-row">
                <TextInput
                  id="firstName"
                  label="First name"
                  required
                  placeholder="Alex"
                  value={form.firstName}
                  onChange={update("firstName")}
                  autoComplete="given-name"
                  error={errors.firstName}
                />
                <TextInput
                  id="lastName"
                  label="Last name"
                  required
                  placeholder="Johnson"
                  value={form.lastName}
                  onChange={update("lastName")}
                  autoComplete="family-name"
                  error={errors.lastName}
                />
              </div>

              <TextInput
                id="company"
                label="Company name"
                required
                placeholder="Acme Crop"
                value={form.company}
                onChange={update("company")}
                autoComplete="organization"
                error={errors.company}
              />

              <div className="about-field">
                <span className="about-label" id="role-label">
                  Your role
                  <span className="about-required" aria-hidden="true">
                    {" *"}
                  </span>
                </span>
                <div
                  className="about-grid"
                  role="radiogroup"
                  aria-labelledby="role-label"
                  aria-invalid={errors.role ? "true" : undefined}
                >
                  {ROLES.map((role, index) => {
                    const selected = form.role === role;
                    return (
                      <button
                        key={role}
                        id={`role-${index}`}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        className={`about-choice${selected ? " about-choice--selected" : ""}${
                          errors.role ? " about-choice--error" : ""
                        }`}
                        onClick={() => selectRole(role)}
                      >
                        {role}
                      </button>
                    );
                  })}
                </div>
                {errors.role && (
                  <p className="field__error" id="role-error" role="alert">
                    {errors.role}
                  </p>
                )}
              </div>

              <div className="about-field">
                <span className="about-label" id="team-size-label">
                  Team size
                </span>
                <div className="about-grid about-grid--team" role="radiogroup" aria-labelledby="team-size-label">
                  {TEAM_SIZES.map((size) => {
                    const selected = form.teamSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        className={`about-choice${selected ? " about-choice--selected" : ""}`}
                        onClick={() => toggleTeamSize(size)}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="about-footer">
                <div className="about-submit-wrap">
                  <button type="submit" className="submit">
                    Continue
                  </button>
                  {saved && (
                    <p className="about-saved" role="status">
                      Profile saved — step 3 is next.
                    </p>
                  )}
                </div>

                <div className="about-steps">
                  <div className="about-dots" aria-hidden="true">
                    <span className="about-dot-done" />
                    <span className="about-dot-active" />
                    <span className="about-dot" />
                    <span className="about-dot" />
                    <span className="about-dot" />
                    <span className="about-dot" />
                  </div>
                  <p>Step 2 of 6</p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </aside>

      <section className="about-right" aria-label="Customer testimonial">
        <figure className="about-testimonial">
          <blockquote className="about-quote">
            “ Flex Cut our manual ops work by 80%. Our team now focuses on strategy, not busywork.
            Its completely changed how we work and plan for growth.”
          </blockquote>
          <figcaption className="about-author">
            <img
              className="about-avatar"
              src={asset("sarah-chen.svg")}
              alt="Sarah chen"
              width="36"
              height="36"
            />
            <div className="about-author__meta">
              <p className="about-author__name">Sarah chen</p>
              <p className="about-author__role">Operations Manager</p>
            </div>
          </figcaption>
        </figure>
      </section>
    </div>
  );
}
