import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../services/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-mark">OV</span>
        <span>
          <strong>VoteSphere</strong>
          <small>Secure digital elections</small>
        </span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        {isAuthenticated && <NavLink to="/dashboard">Dashboard</NavLink>}
        {isAuthenticated && <NavLink to="/vote">Vote</NavLink>}
        {isAuthenticated && <NavLink to="/results">Results</NavLink>}
        {isAuthenticated && isAdmin && <NavLink to="/admin">Admin</NavLink>}
      </nav>

      <div className="nav-actions">
        {!isAuthenticated ? (
          <>
            <Link className="ghost-button" to="/login">
              Login
            </Link>
            <Link className="primary-button compact" to="/register">
              Register
            </Link>
          </>
        ) : (
          <button className="ghost-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}

export default Navbar;
