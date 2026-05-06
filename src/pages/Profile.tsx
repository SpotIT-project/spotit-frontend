import { Link } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  // TODO: Replace with actual user data from auth context/API
  const isAuthenticated = true;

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
    name: "Nume Utilizator",
    location: "București, Sector 1",
    avatar: "https://placehold.jp/100x100.png?text=User",
    stats: {
      reports: 12,
      resolved: 8,
      points: 450,
    },
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Profil</h1>
      </div>

      {/* User Info Card */}
      <div className="profile-card">
        {/* Avatar */}
        <div className="profile-avatar">
          <img src={user.avatar} alt={user.name} />
        </div>

        {/* User Details */}
        <h2 className="profile-name">{user.name}</h2>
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
