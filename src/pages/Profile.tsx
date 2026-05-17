import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/apiClient";
import { getPostsByAuthor } from "../services/postService";
import { PostStatus } from "../types/api";
import type { Post } from "../types/api";
import "./Profile.css";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [myReports, setMyReports] = useState<Post[]>([]);

  useEffect(() => {
    if (!user) return;

    getPostsByAuthor(user.id)
      .then(setMyReports)
      .catch((err) => {
        console.error(getErrorMessage(err));
      });
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="profile-container">
        <div className="profile-empty">
          <div className="empty-icon">User</div>
          <h2 className="empty-title">Conecteaza-te la profil</h2>
          <p className="empty-text">
            Pentru a vedea profilul si a gestiona rapoartele tale, trebuie sa te
            conectezi.
          </p>
          <Link to="/login" className="login-button-profile">
            Intrare in cont
          </Link>
        </div>
      </div>
    );
  }

  const stats = {
    reports: myReports.length,
    resolved: myReports.filter((report) => report.status === PostStatus.Resolved)
      .length,
    points: myReports.reduce((total, report) => total + report.likesCount, 0),
  };
  const avatar = "https://placehold.jp/100x100.png?text=User";

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Profil</h1>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          <img src={avatar} alt={user.fullName} />
        </div>

        <h2 className="profile-name">{user.fullName}</h2>
        <div className="profile-location">
          <span>{user.city}</span>
        </div>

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

      <div className="profile-menu">
        <button
          type="button"
          className="menu-item"
          onClick={() => navigate("/profile/reports")}
        >
          <span className="menu-text">Rapoartele mele</span>
          <span className="menu-arrow">&rsaquo;</span>
        </button>
        <button
          type="button"
          className="menu-item"
          onClick={() => navigate("/profile/settings")}
        >
          <span className="menu-text">Setari</span>
          <span className="menu-arrow">&rsaquo;</span>
        </button>
        <button type="button" className="menu-item logout" onClick={handleLogout}>
          <span className="menu-text">Deconectare</span>
          <span className="menu-arrow">&rsaquo;</span>
        </button>
      </div>
    </div>
  );
}
