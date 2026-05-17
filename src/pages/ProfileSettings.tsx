import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

export default function ProfileSettings() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  return (
    <div className="profile-container standalone-profile-page">
      <button type="button" className="profile-back-button" onClick={() => navigate("/profile")}>
        &larr; Inapoi
      </button>

      <section className="profile-section">
        <div className="section-header">
          <h1>Setari cont</h1>
        </div>

        <div className="account-details">
          <div className="detail-row">
            <span>Nume complet</span>
            <strong>{user.fullName}</strong>
          </div>
          <div className="detail-row">
            <span>Email</span>
            <strong>{user.email}</strong>
          </div>
          <div className="detail-row">
            <span>Oras</span>
            <strong>{user.city}</strong>
          </div>
          <div className="detail-row">
            <span>Rol</span>
            <strong>{user.role}</strong>
          </div>
        </div>

        <div className="policy-note">
          <h2>Politica aplicatiei</h2>
          <p>
            Rapoartele trimise sunt folosite pentru gestionarea problemelor urbane.
            Evita datele personale sensibile in descrieri si incarca doar imagini
            relevante pentru problema raportata.
          </p>
        </div>

        <div className="policy-note secondary">
          <h2>Cont si confidentialitate</h2>
          <p>
            Datele contului sunt folosite pentru autentificare, atribuirea rapoartelor
            si comunicarea statusului. Informatiile publice ale unui raport pot include
            titlul, descrierea, categoria, imaginea si numele autorului daca raportul nu
            este anonim.
          </p>
        </div>
      </section>
    </div>
  );
}
