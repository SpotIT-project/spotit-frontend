import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/apiClient";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email, password });
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Logo */}
      <div className="logo">
        <img src="/Logo.png" alt="SpotIt" className="logo-icon" />
        <span className="logo-text">SpotIt</span>
      </div>

      {/* Login Card */}
      <div className="login-card">
        <h1 className="login-title">Bun venit înapoi</h1>
        <p className="login-subtitle">Împreună construim un oraș mai bun pentru toți</p>

        <form onSubmit={handleLogin} className="login-form">
          {/* Email Input */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="nume@exemplu.ro"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label htmlFor="password">Parolă</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Error Message */}
          {error && (
            <p style={{ color: "#e03131", fontSize: 14, textAlign: "center", margin: 0 }}>
              {error}
            </p>
          )}

          {/* Login Button */}
          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "Se conectează..." : "Intrare în cont"}
          </button>
        </form>

        {/* Registration Link */}
        <p className="register-link">
          Nu ai un cont?{" "}
          <Link to="/register" className="register-link-text">
            Înregistrează-te
          </Link>
        </p>
      </div>
    </div>
  );
}