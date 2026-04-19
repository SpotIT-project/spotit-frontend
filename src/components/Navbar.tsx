import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: 10 }}>Home</Link>
      <Link to="/add-issue" style={{ marginRight: 10 }}>Add Issue</Link>
      <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
      <Link to="/register">Register</Link>
    </div>
  );
}