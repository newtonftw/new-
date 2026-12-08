import { useState } from "react";

const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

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

function FlexLogo() {
  return (
    <div className="flex-logo" aria-label="Flex">
      <div className="flex-logo__bg" />
      <div className="flex-logo__mark">
        <img src={asset("logo.png")} alt="" />
      </div>
      <img className="flex-logo__word" src={asset("flex-word.png")} alt="" />
    </div>
  );
}

function WorkflowCard() {
  return (
    <div className="workflow-card">
      <div className="workflow-card__title">
        <img src={asset("flow-branch.svg")} alt="" width="15" height="15" />
        <span>Example workflow</span>
      </div>
      <div className="workflow">
        <div className="workflow__chips">
          {WORKFLOW_STEPS.map((step) => (
            <div key={step.label} className={`chip chip--${step.tone}`}>
              <span className="chip__dot" />
              <span className="chip__label">{step.label}</span>
            </div>
          ))}
        </div>
        <img className="workflow__link" style={{ left: 87 }} src={asset("connector.svg")} alt="" />
        <img className="workflow__link" style={{ left: 195 }} src={asset("connector.svg")} alt="" />
        <img
          className="workflow__link workflow__link--end"
          style={{ left: 283 }}
          src={asset("connector-end.svg")}
          alt=""
        />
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

function PasswordField({ id, label, placeholder, value, onChange, autoComplete }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input input--password">
        <input
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required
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
    </div>
  );
}

function TextField({ id, label, type = "text", placeholder, value, onChange, autoComplete }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required
        />
      </div>
    </div>
  );
}

function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (!agreed) return setError("Please agree to the Terms of Service and Privacy Policy.");
    setError("");
    // TODO: wire up to your sign-up API.
    console.log("Create account", { name: form.name, email: form.email });
  };

  return (
    <main className="signup">
      <div className="signup__top">
        <header className="signup__header">
          <h1>Create your accout</h1>
          <p>start automating for free - no code required</p>
        </header>

        <div className="social">
          <button type="button" className="social__btn social__btn--google">
            <img src={asset("google.svg")} alt="" width="20" height="20" />
            <span>Sign up with Google</span>
          </button>
          <button type="button" className="social__btn social__btn--github">
            <img src={asset("github.png")} alt="" width="20" height="20" />
            <span>Sign up with GitHub</span>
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
          <TextField
            id="name"
            label="Full name"
            placeholder="Alex Johnson"
            value={form.name}
            onChange={update("name")}
            autoComplete="name"
          />
          <TextField
            id="email"
            label="Work email"
            type="email"
            placeholder="your@company.com"
            value={form.email}
            onChange={update("email")}
            autoComplete="email"
          />
          <PasswordField
            id="password"
            label="Password"
            placeholder="Min. 8 characters"
            value={form.password}
            onChange={update("password")}
            autoComplete="new-password"
          />
          <PasswordField
            id="confirm"
            label="Confirm password"
            placeholder="••••••••••••••"
            value={form.confirm}
            onChange={update("confirm")}
            autoComplete="new-password"
          />
        </div>

        <label className="terms">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          <span className="terms__box" aria-hidden="true" />
          <span className="terms__text">
            I agree to Flex’s <a href="#terms">Terms of Service</a> and{" "}
            <a href="#privacy">Privacy Policy</a>
          </span>
        </label>

        {error && (
          <p className="form__error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="submit">
          Create account
        </button>

        <p className="signin">
          Already have an account? <a href="#signin">Sign In</a>
        </p>
      </form>
    </main>
  );
}

export default function App() {
  return (
    <div className="page">
      <BrandPanel />
      <section className="signup-panel">
        <SignupForm />
      </section>
    </div>
  );
}
