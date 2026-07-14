import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        padding: "20px",
        background: "#111827",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/">Dashboard</Link>
      <Link to="/explorer">Explorer</Link>
      <Link to="/tester">API Tester</Link>
      <Link to="/favorites">Favorites</Link>
      <Link to="/history">History</Link>
    </nav>
  );
}

export default Navbar;