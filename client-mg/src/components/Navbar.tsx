import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        direction: 'rtl', // or 'ltr' for Left-to-Right
        gap: "20px",
        padding: "20px",
        background: "#f5f5f5",
        borderBottom: "1px solid #ddd"
      }}
    >
      <Link to="/">תמונות</Link>
      <Link to="/history">היסטוריה</Link>
      <Link to="/tehillim">תהילים</Link>
    </nav>
  );
}
