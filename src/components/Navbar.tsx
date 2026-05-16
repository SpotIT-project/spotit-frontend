import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  const closeMenu = () => setMenuOpen(false);

  const isStaff = user?.role === "Admin" || user?.role === "CityHallEmployee";
  const isAdmin = user?.role === "Admin";

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src="/Logo.png" alt="SpotIt" className="navbar-logo-icon" />
          <span className="navbar-logo-text">SpotIt</span>
        </Link>

        {/* Navigation Links - Desktop */}
        <div className="navbar-links">
          <Link to="/" className="nav-link">
            Acasă
          </Link>
          <Link to="/add-issue" className="nav-link">
            Raportează
          </Link>
          {isStaff && (
            <Link to="/dashboard" className="nav-link">
              Panou
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="nav-link">
              Admin
            </Link>
          )}
          <Link to="/profile" className="nav-link">
            Profil
          </Link>
        </div>

        {/* Hamburger Menu Button - Mobile */}
        <button
          className={`hamburger-btn ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Dropdown Menu - Hamburger */}
      {menuOpen && (
        <>
          <div className="menu-overlay" onClick={closeMenu}></div>
          <div className="dropdown-menu">
            <Link to="/" className="menu-link" onClick={closeMenu}>
              Acasă
            </Link>
            <Link to="/add-issue" className="menu-link" onClick={closeMenu}>
              Raportează
            </Link>
            {isStaff && (
              <Link to="/dashboard" className="menu-link" onClick={closeMenu}>
                Panou
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" className="menu-link" onClick={closeMenu}>
                Admin
              </Link>
            )}
            <Link to="/profile" className="menu-link" onClick={closeMenu}>
              Profil
            </Link>
          </div>
        </>
      )}
    </nav>
  );
}
