import { useEffect, useState } from "react";
import Fit from "./Fit.jsx";
import Signup from "./Signup.jsx";
import Welcome from "./Welcome.jsx";
import { clearAuthParams, getSession, readAuthError, signOut } from "./auth.js";

const modeFromHash = () => (window.location.hash === "#signin" ? "signin" : "signup");

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [mode, setMode] = useState(modeFromHash);
  const [authError] = useState(() => readAuthError());

  // "#signin" shows the sign-in page, anything else shows sign-up.
  useEffect(() => {
    const onHash = () => setMode(modeFromHash());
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

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
  };

  if (checking) return null;

  return (
    <Fit>
      {user ? (
        <Welcome user={user} onSignOut={handleSignOut} />
      ) : (
        <Signup mode={mode} onSubmit={setUser} authError={authError} />
      )}
    </Fit>
  );
}
