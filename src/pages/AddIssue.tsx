import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddIssue.css";

export default function AddIssue() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Issue submitted:", { title, location, category, details });
  };

  return (
    <div className="add-issue-container">
      <div className="add-issue-card">
        <h1 className="add-issue-title">Raportează o problemă</h1>
        <p className="add-issue-subtitle">Ajută-ne să facem orașul mai bun. Completează detaliile mai jos.</p>

        <form onSubmit={handleSubmit} className="add-issue-form">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Titlu problemă</label>
            <input
              id="title"
              type="text"
              placeholder="Ex: Groapa pe Strada Principală"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label>Adaugă o poză (opțional)</label>
            <div className="upload-area">
              <span className="upload-icon">📷</span>
              <p className="upload-text">Click pentru a încărca imagine</p>
              <input type="file" accept="image/*" className="upload-input" />
            </div>
          </div>

          {/* Location */}
          <div className="form-group">
            <label htmlFor="location">Locație</label>
            <input
              id="location"
              type="text"
              placeholder="Ex: Strada Republicii, nr. 42"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          {/* Category */}
          <div className="form-group">
            <label htmlFor="category">Categorie</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Selectează categoria</option>
              <option value="infrastructure">Infrastructură</option>
              <option value="lighting">Iluminat stradal</option>
              <option value="cleanliness">Curățenie</option>
              <option value="parking">Parcare</option>
              <option value="other">Altele</option>
            </select>
          </div>

          {/* Details */}
          <div className="form-group">
            <label htmlFor="details">Detalii suplimentare (opțional)</label>
            <textarea
              id="details"
              placeholder="Descrie problema în detaliu..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={4}
            />
          </div>

          {/* Buttons */}
          <div className="form-buttons">
            <button type="submit" className="submit-button">
              Trimite raport
            </button>
            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate("/")}
            >
              Anulează
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}