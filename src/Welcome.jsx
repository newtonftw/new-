import "./Welcome.css";
import FlexLogo from "./FlexLogo.jsx";
import { asset } from "./assets.js";

const FEATURES = [
  { icon: "network.svg", size: 20, title: "Automate", text: "Workflows in minutes" },
  { icon: "stars.svg", size: 22, title: "Use AI", text: "CPT-4o, Claude & more" },
  { icon: "track.svg", size: 20, title: "Track", text: "Runs, costs & insights" },
];

// Positions are taken from the Figma frame, relative to the 494 x 638 artwork box.
const APP_TILES = [
  { name: "Gmail", src: "gmail.png", left: 217, top: 0, w: 28, h: 28 },
  { name: "Discord", src: "discord.png", left: 405, top: 169, w: 28, h: 28 },
  { name: "Slack", src: "slack.png", left: 59, top: 369, w: 28, h: 28 },
  { name: "Notion", src: "notion.png", left: 217, top: 369, w: 28, h: 28 },
  { name: "Google Sheets", src: "sheets.png", left: 382, top: 369, w: 21, h: 26.75 },
  { name: "Google Drive", src: "drive.png", left: 27, top: 168, w: 28, h: 28 },
];

const LINES = [
  { src: "line-v-short.svg", left: 241.67, top: 65.67, w: 11, h: 56 },
  { src: "line-h-short.svg", left: 335.67, top: 193.67, w: 56, h: 11 },
  { src: "line-h-short.svg", left: 100.67, top: 192.67, w: 56, h: 11 },
  { src: "line-bracket-top.svg", left: 83.67, top: 274.67, w: 334, h: 82 },
  { src: "line-bracket-bottom.svg", left: 83.67, top: 444.67, w: 334, h: 82 },
];

const STATS = [
  { value: "12.4k", label: "Total Generations", color: "#7f5eff" },
  { value: "98.7%", label: "Success Rate", color: "#4cbd61" },
  { value: "$42.80", label: "AI Cost", color: "rgba(76, 217, 222, 0.93)" },
];

export default function Welcome({ user, onSignOut }) {
  const firstName = user.name.split(/\s+/)[0];

  return (
    <div className="page">
      <aside className="brand-panel welcome-left">
        <div className="w-content">
          <div className="w-logo">
            <FlexLogo />
          </div>

          <div className="w-text">
            <div className="w-heading">
              <h1>Welcome to Flex, {firstName}</h1>
              <p>
                The AI-powered automation platfrom that runs your{" "}
                <br className="w-br" />
                workflows, ao you don’t have to.
              </p>
              <p className="w-account">
                Signed up as <strong>{user.email}</strong>
                {onSignOut && (
                  <>
                    {" · "}
                    <button type="button" className="w-signout" onClick={onSignOut}>
                      Not you? Sign out
                    </button>
                  </>
                )}
              </p>
            </div>

            <div className="w-cards">
              {FEATURES.map((f) => (
                <div key={f.title} className="w-card">
                  <div className="w-card__icon">
                    <img src={asset(f.icon)} alt="" width={f.size} height={f.size} />
                  </div>
                  <div className="w-card__text">
                    <p className="w-card__title">{f.title}</p>
                    <p className="w-card__sub">{f.text}</p>
                  </div>
                </div>
              ))}

              <p className="w-setup">Setup takes about 3 minutes, Let’s go!</p>
              {/* TODO: go to the next onboarding step (step 2 of 6). */}
              <button type="button" className="submit">
                Continue
              </button>
            </div>
          </div>
        </div>

        <div className="w-steps">
          <div className="w-dots" aria-hidden="true">
            <span className="w-dot-active" />
            <span className="w-dot" />
            <span className="w-dot" />
            <span className="w-dot" />
            <span className="w-dot" />
            <span className="w-dot" />
          </div>
          <p>Step 1 of 6</p>
        </div>
      </aside>

      <section className="welcome-right" aria-hidden="true">
        <div className="w-art">
          {LINES.map((l, i) => (
            <img
              key={i}
              className="w-line"
              src={asset(l.src)}
              alt=""
              style={{ left: l.left, top: l.top, width: l.w, height: l.h }}
            />
          ))}

          {APP_TILES.map((t) => (
            <div key={t.name} className="w-tile" style={{ left: t.left, top: t.top }}>
              <img src={asset(t.src)} alt="" style={{ width: t.w, height: t.h }} />
            </div>
          ))}

          <div className="w-agent">
            <div className="w-agent__icon">
              <img src={asset("stars.svg")} alt="" width="28" height="28" />
            </div>
            <div className="w-agent__text">
              <p>AI Agent</p>
              <p>Understands, decides and automates</p>
            </div>
          </div>

          <div className="w-stats">
            {STATS.map((s) => (
              <div key={s.label} className="w-stat">
                <div className="w-stat__top">
                  <span className="w-stat__dot" style={{ background: s.color }} />
                  <span className="w-stat__value">{s.value}</span>
                </div>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
