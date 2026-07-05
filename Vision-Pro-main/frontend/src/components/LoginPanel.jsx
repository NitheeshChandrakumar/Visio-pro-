import { useState } from "react";
import api, { setAuthToken } from "../services/api";

function LoginPanel({ onLogin }) {
  const [email, setEmail] = useState("admin@college.edu");
  const [password, setPassword] = useState("Admin@123");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", { email, password });
      setAuthToken(response.data.access_token);
      onLogin(true);
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <section className="panel login-panel">
      <h2>Administrator Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error ? <p className="error-text">{error}</p> : null}

        <button type="submit">Sign In</button>
      </form>
    </section>
  );
}

export default LoginPanel;
