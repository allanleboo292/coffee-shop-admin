import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (login(username, password)) navigate(state?.from ?? "/admin", { replace: true });
    else setError("Wrong username or password.");
  }

  return (
    <main>
      <form className="panel" onSubmit={handleSubmit}>
        <h1>Admin login</h1>
        <div>
          <label htmlFor="username">Username</label>
          <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit">Log in</button>
        {error && <small role="alert">{error}</small>}
      </form>
    </main>
  );
}