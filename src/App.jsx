import { useEffect, useState } from "react";
import About from "./About.jsx";
import Automation from "./Automation.jsx";
import Dashboard from "./Dashboard.jsx";
import Fit from "./Fit.jsx";
import Launch from "./Launch.jsx";
import Signup from "./Signup.jsx";
import TeamInvite from "./TeamInvite.jsx";
import Tools from "./Tools.jsx";
import Welcome from "./Welcome.jsx";
import { clearAuthParams, getSession, readAuthError, signOut } from "./auth.js";
import { getTeamInvites } from "./team.js";
import { clearToolParams, getSalesforceStatus, readToolError } from "./tools.js";

const STEP_HASHES = { "#about": 2, "#automation": 3, "#tools": 4, "#invite": 5, "#launch": 6, "#dashboard": 7 };
const modeFromHash = () => (window.location.hash === "#signin" ? "signin" : "signup");
const stepFromHash = () => STEP_HASHES[window.location.hash] || 1;

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [mode, setMode] = useState(modeFromHash);
  const [step, setStep] = useState(stepFromHash);
  const [about, setAbout] = useState(null);
  const [areas, setAreas] = useState([]);
  const [tools, setTools] = useState([]);
  const [invites, setInvites] = useState([]);
  const [salesforce, setSalesforce] = useState({ connected: false, account: null });
  const [authError] = useState(() => readAuthError());
  const [toolError] = useState(() => readToolError());

  // "#signin" shows the sign-in page; when signed in, "#about", "#automation" and "#tools" show steps 2 to 4 of onboarding.
  useEffect(() => {
    const onHash = () => {
      setMode(modeFromHash());
      setStep(stepFromHash());
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    clearAuthParams();
    clearToolParams();
    let alive = true;
    Promise.all([getSession(), getSalesforceStatus(), getTeamInvites()]).then(([u, sf, inv]) => {
      if (!alive) return;
      setUser(u);
      setSalesforce(sf);
      setInvites(inv);
      setChecking(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  const goTo = (n, hash) => {
    setStep(n);
    if (window.location.hash !== hash) window.location.hash = hash;
  };

  const handleAboutContinue = (data) => {
    // TODO: send the onboarding profile to a backend.
    setAbout(data);
    goTo(3, "#automation");
  };

  const handleAutomationContinue = (picked) => {
    // TODO: send the chosen areas to a backend.
    setAreas(picked);
    goTo(4, "#tools");
  };

  const handleToolsContinue = (connected) => {
    // TODO: send the tools to a backend.
    setTools(connected);
    goTo(5, "#invite");
  };

  const handleInviteContinue = (savedInvites) => {
    setInvites(savedInvites);
    goTo(6, "#launch");
  };

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
    setAbout(null);
    setAreas([]);
    setTools([]);
    setInvites([]);
    setStep(1);
    if (STEP_HASHES[window.location.hash]) {
      window.history.replaceState({}, "", window.location.pathname + window.location.search);
    }
  };

  if (checking) return null;

  let screen;
  if (!user) {
    screen = <Signup mode={mode} onSubmit={setUser} authError={authError} />;
  } else if (step === 7) {
    screen = <Dashboard user={user} about={about} />;
  } else if (step === 6) {
    screen = <Launch about={about} areas={areas} tools={tools} onLaunch={() => goTo(7, "#dashboard")} />;
  } else if (step === 5) {
    screen = <TeamInvite initialInvites={invites} onContinue={handleInviteContinue} />;
  } else if (step === 4) {
    screen = (
      <Tools
        connected={tools}
        salesforce={salesforce}
        toolError={toolError}
        onSalesforceChange={setSalesforce}
        onContinue={handleToolsContinue}
      />
    );
  } else if (step === 3) {
    screen = <Automation selected={areas} onContinue={handleAutomationContinue} />;
  } else if (step === 2) {
    screen = <About initialValues={about} onContinue={handleAboutContinue} />;
  } else {
    screen = <Welcome user={user} onContinue={() => goTo(2, "#about")} onSignOut={handleSignOut} />;
  }

  return <Fit>{screen}</Fit>;
}
