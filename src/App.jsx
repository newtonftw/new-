import { useEffect, useState } from "react";
import Fit from "./Fit.jsx";
import Signup from "./Signup.jsx";
import Welcome from "./Welcome.jsx";
import { clearAuthParams, getSession, readAuthError, signOut } from "./auth.js";

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [authError] = useState(() => readAuthError());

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
        <Signup onSubmit={setUser} authError={authError} />
      )}
    </Fit>
  );
}
