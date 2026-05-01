import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <img src="/logo.png" alt="SpotIt" className="navbar-logo-icon" />
          <span className="navbar-logo-text">SpotIt</span>
        </Link>

        {/* Navigation Links */}
        <div className="navbar-links">
          <Link to="/" className="nav-link">
            Acasă
          </Link>
          <Link to="/add-issue" className="nav-link">
            Raportează
          </Link>
          <Link to="/login" className="nav-link">
            Autentificare
          </Link>
          <Link to="/register" className="nav-link nav-link-register">
            Înregistrare
          </Link>
        </div>
      </div>
    </nav>
  );
}