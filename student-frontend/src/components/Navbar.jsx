import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// this the code for Navigation 
function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <strong>Student Manager</strong>
      <div>
        <span className="badge">{user.username} · {user.role}</span>
        <button className="secondary" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar