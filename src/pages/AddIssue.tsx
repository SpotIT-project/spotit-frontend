import { useState } from "react";
import "./AddIssue.css";

export default function AddIssue() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [details, setDetails] = useState("");

  return (
    <div className="container">
      <input
        className="input"
        placeholder="Titlu problemă"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        />
      <p className="subtitle">
        Ajută-ne să facem orașul mai bun. Completează detaliile mai jos.
      </p>

      {/* Upload imagine */}
      <div className="card upload">
        <span>📷</span>
        <p>Adaugă o poză</p>
      </div>

      {/* Locație */}
      <input
        className="input"
        placeholder="Scrie strada sau zona"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      {/* Categorie */}
      <select
        className="input"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Selectează categoria</option>
        <option value="road">Drum</option>
        <option value="lighting">Iluminat</option>
        <option value="cleanliness">Curățenie</option>
      </select>

      {/* Detalii */}
      <textarea
        className="textarea"
        placeholder="Adaugă detalii (opțional)"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />

      {/* Submit */}
      <button className="submit">Trimite problema</button>
    </div>
  );
}