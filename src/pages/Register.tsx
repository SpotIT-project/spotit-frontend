import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/apiClient";
import "./Register.css";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Parolele nu se potrivesc!");
      return;
    }
    setLoading(true);
    try {
      await register({ fullName, email, password, city });
      navigate("/login");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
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
          {/* Full Name Input */}
          <div className="form-group">
            <label htmlFor="fullName">Nume complet</label>
            <input
              id="fullName"
              type="text"
              placeholder="Ion Popescu"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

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

          {/* City Input */}
          <div className="form-group">
            <label htmlFor="city">Oraș</label>
            <input
              id="city"
              type="text"
              placeholder="Oradea"
              value={city}
              onChange={(e) => setCity(e.target.value)}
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

          {/* Error Message */}
          {error && (
            <p style={{ color: "#e03131", fontSize: 14, textAlign: "center", margin: 0 }}>
              {error}
            </p>
          )}

          {/* Register Button */}
          <button type="submit" className="register-button" disabled={loading}>
            {loading ? "Se creează contul..." : "Creează cont"}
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
