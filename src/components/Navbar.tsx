import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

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
          <Link to="/login" className="nav-link">
            Autentificare
          </Link>
          <Link to="/register" className="nav-link nav-link-register">
            Înregistrare
          </Link>
        </div>

        {/* Hamburger Menu Button - Mobile */}
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Slide-out Drawer Menu */}
      {menuOpen && (
        <>
          <div className="drawer-overlay" onClick={closeMenu}></div>
          <div className="drawer-menu">
            {/* Drawer Header */}
            <div className="drawer-header">
              <span className="drawer-title">Meniu</span>
              <button
                className="drawer-close-btn"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            {/* Drawer Links */}
            <div className="drawer-links-container">
              <Link to="/" className="drawer-link" onClick={closeMenu}>
                <span className="drawer-link-text">Acasă</span>
              </Link>
              <Link to="/add-issue" className="drawer-link" onClick={closeMenu}>
                <span className="drawer-link-text">Raportează</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}