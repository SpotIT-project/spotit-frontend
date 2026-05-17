import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPosts } from "../services/postService";
import { getApiAssetUrl, getErrorMessage } from "../services/apiClient";
import { statusIcon, statusLabel } from "../utils/postStatus";
import type { Post } from "../types/api";
import "./Home.css";

const PLACEHOLDER_IMAGE = "https://placehold.jp/150x100.png?text=SpotIt";

export default function Home() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"top" | "latest">("top");
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getPosts({ sortByPopularity: filter === "top", pageSize: 20 })
      .then((result) => setPosts(result.items))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [filter]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Infrastructură":
        return "🏗️";
      case "Iluminat stradal":
        return "💡";
      case "Curățenie":
        return "🧹";
      default:
        return "📍";
    }
  };

  return (
    <div className="home-container">
      {/* Header */}
      <div className="home-header">
        <h1 className="home-title">Probleme Urbane</h1>

        {/* Filters */}
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === "top" ? "active" : ""}`}
            onClick={() => setFilter("top")}
          >
            <span className="filter-icon">🔥</span>
            Top votate
          </button>
          <button
            className={`filter-btn ${filter === "latest" ? "active" : ""}`}
            onClick={() => setFilter("latest")}
          >
            <span className="filter-icon">🕐</span>
            Ultimele
          </button>
        </div>
      </div>

      {/* Issues Grid */}
      <div className="issues-container">
        {loading && <p>Se încarcă...</p>}
        {!loading && error && <p style={{ color: "#e03131" }}>{error}</p>}
        {!loading && !error && posts.length === 0 && (
          <p>Nu există probleme raportate momentan.</p>
        )}
        {!loading &&
          !error &&
          posts.map((post) => (
            <div
              key={post.id}
              className="issue-card"
              onClick={() => navigate(`/issue/${post.id}`)}
            >
              {/* Left Content */}
              <div className="card-content">
                <div className="card-category">
                  <span className="category-icon">{getCategoryIcon(post.categoryName)}</span>
                  <span className="category-text">{post.categoryName}</span>
                </div>

                <h3 className="card-title">{post.title}</h3>

                <div className="card-status">
                  <span>{statusIcon(post.status)}</span>
                  <span>{statusLabel(post.status)}</span>
                </div>
              </div>

              {/* Right Image */}
              <div className="card-image">
                <img
                  src={getApiAssetUrl(post.photoUrl) ?? PLACEHOLDER_IMAGE}
                  alt={post.title}
                  onError={(e) => {
                    e.currentTarget.src = PLACEHOLDER_IMAGE;
                  }}
                />
              </div>

              {/* Bottom Votes */}
              <div className="card-votes">
                <span className="vote-icon">⭐</span>
                <span className="vote-count">{post.likesCount} susțineri</span>
              </div>
            </div>
          ))}
      </div>

      {/* Floating Action Button */}
      <button
        className="fab"
        onClick={() => navigate("/add-issue")}
        title="Adaugă raport nou"
      >
        <span>+</span>
      </button>
    </div>
  );
}
