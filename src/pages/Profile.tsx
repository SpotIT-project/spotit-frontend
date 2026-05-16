import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!user) {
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

  // Stats are not yet exposed by the API — placeholder until that endpoint exists.
  const stats = { reports: 0, resolved: 0, points: 0 };
  const avatar = "https://placehold.jp/100x100.png?text=User";

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Profil</h1>
      </div>

      {/* User Info Card */}
      <div className="profile-card">
        {/* Avatar */}
        <div className="profile-avatar">
          <img src={avatar} alt={user.fullName} />
        </div>

        {/* User Details */}
        <h2 className="profile-name">{user.fullName}</h2>
        <div className="profile-location">
          <span className="location-icon">📍</span>
          <span>{user.city}</span>
        </div>

        {/* Stats */}
        <div className="profile-stats">
          <div className="stat-item">
            <div className="stat-number">{stats.reports}</div>
            <div className="stat-label">Rapoarte</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.resolved}</div>
            <div className="stat-label">Rezolvate</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.points}</div>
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
        <div className="menu-item logout" onClick={handleLogout}>
          <span className="menu-icon">🚪</span>
          <span className="menu-text">Deconectare</span>
          <span className="menu-arrow">›</span>
        </div>
      </div>
    </div>
  );
}
