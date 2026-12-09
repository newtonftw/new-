import { useState } from "react";
import Fit from "./Fit.jsx";
import Signup from "./Signup.jsx";
import Welcome from "./Welcome.jsx";

export default function App() {
  // Set once the sign-up form passes validation; the Welcome screen reads it.
  const [user, setUser] = useState(null);

  return <Fit>{user ? <Welcome user={user} /> : <Signup onSubmit={setUser} />}</Fit>;
}
