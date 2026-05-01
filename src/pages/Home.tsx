import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

interface Issue {
  id: number;
  title: string;
  category: string;
  status: string;
  votes: number;
  image?: string;
}

export default function Home() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"top" | "latest">("top");

  // Mock data - will be replaced with API calls
  const issues: Issue[] = [
    {
      id: 1,
      title: "Groapa pe Strada Republicii",
      category: "Infrastructură",
      status: "În progres",
      votes: 24,
      image: "https://via.placeholder.com/150x100?text=Groapa",
    },
    {
      id: 2,
      title: "Lumina stradala defecta in Piata Unirii",
      category: "Iluminat stradal",
      status: "Finalizat",
      votes: 25,
      image: "https://via.placeholder.com/150x100?text=Lumina",
    },
    {
      id: 3,
      title: "Gunoi neridicaţ de pe Strada Mihai Viteazul",
      category: "Curățenie",
      status: "În așteptare",
      votes: 20,
      image: "https://via.placeholder.com/150x100?text=Gunoi",
    },
    {
      id: 4,
      title: "Murdărie în mijloacele de transport",
      category: "Curățenie",
      status: "În progres",
      votes: 40,
      image: "https://via.placeholder.com/150x100?text=Transport",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "În progres":
        return "📊";
      case "Finalizat":
        return "✅";
      case "În așteptare":
        return "⏳";
      default:
        return "❓";
    }
  };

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
        {issues.map((issue) => (
          <div
            key={issue.id}
            className="issue-card"
            onClick={() => navigate(`/issue/${issue.id}`)}
          >
            {/* Left Content */}
            <div className="card-content">
              <div className="card-category">
                <span className="category-icon">{getCategoryIcon(issue.category)}</span>
                <span className="category-text">{issue.category}</span>
              </div>
              
              <h3 className="card-title">{issue.title}</h3>
              
              <div className="card-status">
                <span>{getStatusIcon(issue.status)}</span>
                <span>{issue.status}</span>
              </div>
            </div>

            {/* Right Image */}
            <div className="card-image">
              <img src={issue.image} alt={issue.title} />
            </div>

            {/* Bottom Votes */}
            <div className="card-votes">
              <span className="vote-icon">⭐</span>
              <span className="vote-count">{issue.votes} susțineri</span>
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