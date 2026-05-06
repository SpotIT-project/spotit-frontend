import { Link } from "react-router-dom";
import { useState } from "react";
import "./Profile.css";

export default function Profile() {
  // TODO: Replace with actual user data from auth context/API
  const isAuthenticated = true;
  const [editName, setEditName] = useState(false);
  const [userName, setUserName] = useState("Nume Utilizator");

  if (!isAuthenticated) {
    return (
      <div className="profile-container">
        <div className="profile-empty">
          <div className="empty-icon">👤</div>
          <h2 className="empty-title">Conectează-te la profil</h2>
          <p className="empty-text">
            Pentru a vedea profilul și a gestiona rapoartele tale, trebuie să te conectezi.
          </p>
          <Link to="/login" className="login-button-profile">
            Intrare în cont
          </Link>
        </div>
      </div>
    );
  }

  // Authenticated user profile
  const user = {
    name: userName,
    location: "București, Sector 1",
    avatar: "https://placehold.jp/100x100.png?text=User",
    stats: {
      reports: 12,
      resolved: 8,
      points: 450,
    },
  };

  const handleSaveName = () => {
    if (userName.trim()) {
      setEditName(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Profil</h1>
      </div>

      {/* User Info Card */}
      <div className="profile-card">
        {/* Avatar with Edit Button */}
        <div className="profile-avatar-wrapper">
          <div className="profile-avatar">
            <img src={user.avatar} alt={user.name} />
          </div>
          <button className="avatar-edit-btn" title="Schimbă poza">
            📷
          </button>
        </div>

        {/* User Name - Editable */}
        {editName ? (
          <div className="name-edit-mode">
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="name-input"
              autoFocus
            />
            <div className="name-edit-buttons">
              <button className="btn-save" onClick={handleSaveName}>
                ✓
              </button>
              <button
                className="btn-cancel"
                onClick={() => setEditName(false)}
              >
                ✕
              </button>
            </div>
          </div>
        ) : (
          <div className="profile-name-wrapper">
            <h2 className="profile-name">{user.name}</h2>
            <button
              className="name-edit-btn"
              onClick={() => setEditName(true)}
              title="Editează nume"
            >
              ✏️
            </button>
          </div>
        )}

        {/* Location */}
        <div className="profile-location">
          <span className="location-icon">📍</span>
          <span>{user.location}</span>
        </div>

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat-item">
            <div className="stat-number">{user.stats.reports}</div>
            <div className="stat-label">Rapoarte</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{user.stats.resolved}</div>
            <div className="stat-label">Rezolvate</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{user.stats.points}</div>
            <div className="stat-label">Puncte</div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="profile-menu">
        <div className="menu-item">
          <span className="menu-icon">📋</span>
          <span className="menu-text">Rapoartele mele</span>
          <span className="menu-arrow">›</span>
        </div>
        <div className="menu-item">
          <span className="menu-icon">❤️</span>
          <span className="menu-text">Favorite</span>
          <span className="menu-arrow">›</span>
        </div>
        <div className="menu-item">
          <span className="menu-icon">⚙️</span>
          <span className="menu-text">Setări</span>
          <span className="menu-arrow">›</span>
        </div>
        <div className="menu-item logout">
          <span className="menu-icon">🚪</span>
          <span className="menu-text">Deconectare</span>
          <span className="menu-arrow">›</span>
        </div>
      </div>
    </div>
  );
}
