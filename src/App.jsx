import { useEffect, useState } from "react";
import About from "./About.jsx";
import Fit from "./Fit.jsx";
import Signup from "./Signup.jsx";
import Welcome from "./Welcome.jsx";
import { clearAuthParams, getSession, readAuthError, signOut } from "./auth.js";

const modeFromHash = () => (window.location.hash === "#signin" ? "signin" : "signup");
const stepFromHash = () => (window.location.hash === "#about" ? 2 : 1);

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [mode, setMode] = useState(modeFromHash);
  const [step, setStep] = useState(stepFromHash);
  const [about, setAbout] = useState(null);
  const [authError] = useState(() => readAuthError());

  // "#signin" shows the sign-in page; when signed in, "#about" shows step 2 of onboarding.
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

  const handleContinueWelcome = () => {
    setStep(2);
    if (window.location.hash !== "#about") {
      window.location.hash = "#about";
    }
  };

  const handleAboutContinue = (data) => {
    // TODO: send onboarding profile to backend and advance to step 3 of 6 (Automation options).
    setAbout(data);
  };

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
    setAbout(null);
    setStep(1);
    if (window.location.hash === "#about") {
      window.history.replaceState({}, "", window.location.pathname + window.location.search);
    }
  };

  if (checking) return null;

  return (
    <Fit>
      {user ? (
        step === 2 ? (
          <About initialValues={about} onContinue={handleAboutContinue} />
        ) : (
          <Welcome user={user} onContinue={handleContinueWelcome} onSignOut={handleSignOut} />
        )
      ) : (
        <Signup mode={mode} onSubmit={setUser} authError={authError} />
      )}
    </Fit>
  );
}
