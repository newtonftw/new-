import { useEffect, useState } from "react";
import About from "./About.jsx";
import Automation from "./Automation.jsx";
import Fit from "./Fit.jsx";
import Signup from "./Signup.jsx";
import Welcome from "./Welcome.jsx";
import { clearAuthParams, getSession, readAuthError, signOut } from "./auth.js";

const STEP_HASHES = { "#about": 2, "#automation": 3 };
const modeFromHash = () => (window.location.hash === "#signin" ? "signin" : "signup");
const stepFromHash = () => STEP_HASHES[window.location.hash] || 1;

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [mode, setMode] = useState(modeFromHash);
  const [step, setStep] = useState(stepFromHash);
  const [about, setAbout] = useState(null);
  const [areas, setAreas] = useState([]);
  const [authError] = useState(() => readAuthError());

  // "#signin" shows the sign-in page; when signed in, "#about" and "#automation" show steps 2 and 3 of onboarding.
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
    let alive = true;
    getSession().then((u) => {
      if (!alive) return;
      setUser(u);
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
    // TODO: send the chosen areas to a backend and advance to step 4 of 6 (Tools, Figma 21:762) once it is built.
    setAreas(picked);
  };

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
    setAbout(null);
    setAreas([]);
    setStep(1);
    if (STEP_HASHES[window.location.hash]) {
      window.history.replaceState({}, "", window.location.pathname + window.location.search);
    }
  };

  if (checking) return null;

  let screen;
  if (!user) {
    screen = <Signup mode={mode} onSubmit={setUser} authError={authError} />;
  } else if (step === 3) {
    screen = <Automation selected={areas} onContinue={handleAutomationContinue} />;
  } else if (step === 2) {
    screen = <About initialValues={about} onContinue={handleAboutContinue} />;
  } else {
    screen = <Welcome user={user} onContinue={() => goTo(2, "#about")} onSignOut={handleSignOut} />;
  }

  return <Fit>{screen}</Fit>;
}
