import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/apiClient";
import { getPostsByAuthor } from "../services/postService";
import type { Post } from "../types/api";
import { statusLabel } from "../utils/postStatus";
import "./Profile.css";

export default function MyReports() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [reports, setReports] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    getPostsByAuthor(user.id)
      .then(setReports)
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <div className="profile-container standalone-profile-page">
      <button type="button" className="profile-back-button" onClick={() => navigate("/profile")}>
        &larr; Inapoi
      </button>

      <section className="profile-section">
        <div className="section-header">
          <h1>Rapoartele mele</h1>
          <span>{reports.length} total</span>
        </div>

        {loading && <p className="section-muted">Se incarca rapoartele...</p>}
        {error && <p className="section-error">{error}</p>}
        {!loading && !error && reports.length === 0 && (
          <div className="reports-empty">
            <p>Nu ai creat inca niciun raport.</p>
            <button type="button" onClick={() => navigate("/add-issue")}>
              Creeaza primul raport
            </button>
          </div>
        )}

        {!loading && !error && reports.length > 0 && (
          <div className="reports-list">
            {reports.map((report) => (
              <button
                type="button"
                key={report.id}
                className="report-row"
                onClick={() => navigate(`/issue/${report.id}`)}
              >
                <div>
                  <h3>{report.title}</h3>
                  <p>{report.categoryName}</p>
                </div>
                <div className="report-row-meta">
                  <span>{statusLabel(report.status)}</span>
                  <span>{report.likesCount} sustineri</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
