import { Fragment, useState } from "react";
import FlexLogo from "./FlexLogo.jsx";
import { asset } from "./assets.js";
import { startOAuth } from "./auth.js";

const FEATURES = [
  "Visual drag-and-drop workflow builder",
  "Connect 100+ apps and intergrations",
  "AI-powered automation at every step",
  "Real-time monitoring and analytics",
];

const WORKFLOW_STEPS = [
  { label: "Webhook", tone: "blue" },
  { label: "AI Model", tone: "purple" },
  { label: "Filter", tone: "orange" },
  { label: "Send Email", tone: "green" },
];

const STATS = [
  { value: "12k+", label: "Workflows" },
  { value: "98.7%", label: "Success rate" },
  { value: "100+", label: "Integration" },
];

function WorkflowCard() {
  return (
    <div className="workflow-card">
      <div className="workflow-card__title">
        <img src={asset("flow-branch.svg")} alt="" width="15" height="15" />
        <span>Example workflow</span>
      </div>
      <div className="workflow">
        {WORKFLOW_STEPS.map((step, i) => (
          <Fragment key={step.label}>
            <div className={`chip chip--${step.tone}`}>
              <span className="chip__dot" />
              <span className="chip__label">{step.label}</span>
            </div>
            {i < WORKFLOW_STEPS.length - 1 && (
              <img
                className={`workflow__link${i === WORKFLOW_STEPS.length - 2 ? " workflow__link--end" : ""}`}
                src={asset(i === WORKFLOW_STEPS.length - 2 ? "connector-end.svg" : "connector.svg")}
                alt=""
              />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function BrandPanel() {
  return (
    <aside className="brand-panel">
      <div className="brand-panel__inner">
        <div className="brand-panel__top">
          <FlexLogo />
          <div className="brand-panel__content">
            <div className="badge">
              <span className="badge__dot">
                <span />
              </span>
              <p>Trusted by 3,000+ teams worldwide</p>
            </div>

            <div className="brand-panel__body">
              <div className="brand-panel__copy">
                <div className="brand-panel__heading">
                  <h2>
                    Automate smarter.
                    <br />
                    Scale faster.
                  </h2>
                  <p>
                    Build powerful AI automation workflows that connect your entire stack - no code
                    required
                  </p>
                </div>
                <ul className="features">
                  {FEATURES.map((text) => (
                    <li key={text}>
                      <span className="features__bullet" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <WorkflowCard />
            </div>
          </div>
        </div>

        <dl className="stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="stats__item">
              <dd>{stat.value}</dd>
              <dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </aside>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_ORDER = ["name", "email", "password", "confirm", "terms"];

function validateSignin(form) {
  const errors = {};
  if (!form.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = "Please enter a valid email address.";
  if (!form.password) errors.password = "Please enter your password.";
  return errors;
}

// Turns "indrajeet.kumar@x.com" into "Indrajeet Kumar" for the Welcome screen.
function nameFromEmail(email) {
  return email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

function validate(form, agreed) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your full name.";
  if (!form.email.trim()) errors.email = "Please enter your work email.";
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = "Please enter a valid email address.";
  if (!form.password) errors.password = "Please enter a password.";
  else if (form.password.length < 8) errors.password = "Password must be at least 8 characters.";
  if (!form.confirm) errors.confirm = "Please confirm your password.";
  else if (form.confirm !== form.password) errors.confirm = "Passwords do not match.";
  if (!agreed) errors.terms = "Please agree to the Terms of Service and Privacy Policy.";
  return errors;
}

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function TextField({ id, label, type = "text", placeholder, value, onChange, autoComplete, error }) {
  return (
    <Field id={id} label={label} error={error}>
      <div className={`input${error ? " input--error" : ""}`}>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </div>
    </Field>
  );
}

function PasswordField({ id, label, placeholder, value, onChange, autoComplete, error }) {
  const [visible, setVisible] = useState(false);
  return (
    <Field id={id} label={label} error={error}>
      <div className={`input input--password${error ? " input--error" : ""}`}>
        <input
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <button
          type="button"
          className="input__toggle"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
        >
          <img src={asset("eye-slash.svg")} alt="" width="26" height="26" />
        </button>
      </div>
    </Field>
  );
}

function SignupForm({ mode, onSubmit, authError }) {
  const signin = mode === "signin";
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [redirecting, setRedirecting] = useState(null);

  // Errors only appear after the first submit attempt, then update live as the user fixes them.
  const check = () => (signin ? validateSignin(form) : validate(form, agreed));
  const errors = submitted ? check() : {};

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const social = (provider) => () => {
    setRedirecting(provider);
    startOAuth(provider);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = check();
    const first = FIELD_ORDER.find((key) => found[key]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    // TODO: call your sign-up / sign-in API here. The password is intentionally not passed on.
    const email = form.email.trim();
    onSubmit({ name: signin ? nameFromEmail(email) || email : form.name.trim(), email });
  };

  return (
    <main className="signup">
      <div className="signup__top">
        <header className="signup__header">
          <h1>{signin ? "Welcome back" : "Create your accout"}</h1>
          <p>{signin ? "sign in to pick up where you left off" : "start automating for free - no code required"}</p>
        </header>

        {authError && (
          <p className="auth-error" role="alert">
            {authError}
          </p>
        )}

        <div className="social">
          <button
            type="button"
            className="social__btn social__btn--google"
            onClick={social("google")}
            disabled={Boolean(redirecting)}
          >
            <img src={asset("google.svg")} alt="" width="20" height="20" />
            <span>{redirecting === "google" ? "Redirecting…" : `Sign ${signin ? "in" : "up"} with Google`}</span>
          </button>
          <button
            type="button"
            className="social__btn social__btn--github"
            onClick={social("github")}
            disabled={Boolean(redirecting)}
          >
            <img src={asset("github.png")} alt="" width="20" height="20" />
            <span>{redirecting === "github" ? "Redirecting…" : `Sign ${signin ? "in" : "up"} with GitHub`}</span>
          </button>
        </div>
      </div>

      <div className="divider" role="separator" aria-label="Or">
        <img src={asset("divider.svg")} alt="" />
        <span>Or</span>
        <img src={asset("divider.svg")} alt="" />
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="form__fields">
          {!signin && (
            <TextField
              id="name"
              label="Full name"
              placeholder="Alex Johnson"
              value={form.name}
              onChange={update("name")}
              autoComplete="name"
              error={errors.name}
            />
          )}
          <TextField
            id="email"
            label={signin ? "Email" : "Work email"}
            type="email"
            placeholder="your@company.com"
            value={form.email}
            onChange={update("email")}
            autoComplete="email"
            error={errors.email}
          />
          <PasswordField
            id="password"
            label="Password"
            placeholder={signin ? "Your password" : "Min. 8 characters"}
            value={form.password}
            onChange={update("password")}
            autoComplete={signin ? "current-password" : "new-password"}
            error={errors.password}
          />
          {!signin && (
            <PasswordField
              id="confirm"
              label="Confirm password"
              placeholder="••••••••••••••"
              value={form.confirm}
              onChange={update("confirm")}
              autoComplete="new-password"
              error={errors.confirm}
            />
          )}
        </div>

        {!signin && (
        <div className="terms-wrap">
          <label className={`terms${errors.terms ? " terms--error" : ""}`}>
            <input
              id="terms"
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              aria-invalid={errors.terms ? "true" : undefined}
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <span className="terms__box" aria-hidden="true" />
            <span className="terms__text">
              I agree to Flex’s <a href="#terms">Terms of Service</a> and{" "}
              <a href="#privacy">Privacy Policy</a>
            </span>
          </label>
          {errors.terms && (
            <p className="field__error" id="terms-error" role="alert">
              {errors.terms}
            </p>
          )}
        </div>
        )}

        <button type="submit" className="submit">
          {signin ? "Sign in" : "Create account"}
        </button>

        <p className="signin">
          {signin ? (
            <>
              New to Flex? <a href="#signup">Create an account</a>
            </>
          ) : (
            <>
              Already have an account? <a href="#signin">Sign In</a>
            </>
          )}
        </p>
      </form>
    </main>
  );
}

export default function Signup({ mode = "signup", onSubmit, authError }) {
  return (
    <div className="page">
      <BrandPanel />
      <section className="signup-panel">
        <SignupForm key={mode} mode={mode} onSubmit={onSubmit} authError={authError} />
      </section>
    </div>
  );
}
