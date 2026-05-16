import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../services/categoryService";
import { createPost, uploadPhoto } from "../services/postService";
import { getErrorMessage } from "../services/apiClient";
import type { Category } from "../types/api";
import "./AddIssue.css";

export default function AddIssue() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [details, setDetails] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // The backend post has no dedicated location field, so we keep it in the description.
    const description = details.trim()
      ? `Locație: ${location}\n\n${details.trim()}`
      : `Locație: ${location}`;
    try {
      const { id } = await createPost({
        title,
        description,
        categoryId: Number(category),
        isAnonymous: false,
      });
      if (file) {
        await uploadPhoto(id, file);
      }
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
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
              <p className="upload-text">
                {file ? file.name : "Click pentru a încărca imagine"}
              </p>
              <input
                type="file"
                accept="image/*"
                className="upload-input"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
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
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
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

          {/* Error Message */}
          {error && (
            <p style={{ color: "#e03131", fontSize: 14, textAlign: "center", margin: 0 }}>
              {error}
            </p>
          )}

          {/* Buttons */}
          <div className="form-buttons">
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? "Se trimite..." : "Trimite raport"}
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
