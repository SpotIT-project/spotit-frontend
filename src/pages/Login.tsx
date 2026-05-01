import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password });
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

          {/* Password Input with Forgot Password Link */}
          <div className="form-group">
            <div className="password-header">
              <label htmlFor="password">Parolă</label>
              <Link to="/forgot-password" className="forgot-password-link">
                Parolă uitată?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Login Button */}
          <button type="submit" className="login-button">
            Intrare în cont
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