import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Parolele nu se potrivesc!");
      return;
    }
    console.log("Register attempt:", { email, password });
  };

  return (
    <div className="register-container">
      {/* Logo */}
      <div className="logo">
        <img src="/Logo.png" alt="SpotIt" className="logo-icon" />
        <span className="logo-text">SpotIt</span>
      </div>

      {/* Register Card */}
      <div className="register-card">
        <h1 className="register-title">Alătură-te comunității</h1>
        <p className="register-subtitle">Raportează probleme din orașul tău și ajută la îmbunătățire</p>

        <form onSubmit={handleRegister} className="register-form">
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

          {/* Confirm Password Input */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmă parola</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* Register Button */}
          <button type="submit" className="register-button">
            Creează cont
          </button>
        </form>

        {/* Login Link */}
        <p className="login-link">
          Ai deja un cont?{" "}
          <Link to="/login" className="login-link-text">
            Autentifică-te
          </Link>
        </p>
      </div>
    </div>
  );
}